from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import base64

# Cloudinary setup (optional - for image uploads)
try:
    import cloudinary
    import cloudinary.uploader
    cloudinary.config(
        cloud_name=os.getenv('CLOUDINARY_CLOUD_NAME'),
        api_key=os.getenv('CLOUDINARY_API_KEY'),
        api_secret=os.getenv('CLOUDINARY_API_SECRET')
    )
    CLOUDINARY_ENABLED = all([
        os.getenv('CLOUDINARY_CLOUD_NAME'),
        os.getenv('CLOUDINARY_API_KEY'),
        os.getenv('CLOUDINARY_API_SECRET')
    ])
except ImportError:
    CLOUDINARY_ENABLED = False

# Stripe setup (for payments)
try:
    import stripe
    stripe.api_key = os.getenv('STRIPE_SECRET_KEY')
    STRIPE_ENABLED = bool(os.getenv('STRIPE_SECRET_KEY'))
except ImportError:
    STRIPE_ENABLED = False

# PhonePe setup
import hashlib
import json
import httpx

PHONEPE_MERCHANT_ID = os.getenv('PHONEPE_MERCHANT_ID')
PHONEPE_SALT_KEY = os.getenv('PHONEPE_SALT_KEY')
PHONEPE_SALT_INDEX = os.getenv('PHONEPE_SALT_INDEX', '1')
PHONEPE_MODE = os.getenv('PHONEPE_MODE', 'TEST')
PHONEPE_REDIRECT_URL = os.getenv('PHONEPE_REDIRECT_URL', 'http://localhost:3000/payment/callback')
PHONEPE_CALLBACK_URL = os.getenv('PHONEPE_CALLBACK_URL', 'http://localhost:8000/api/phonepe/callback')

PHONEPE_ENABLED = bool(PHONEPE_MERCHANT_ID and PHONEPE_SALT_KEY)

if PHONEPE_MODE == 'PROD':
    PHONEPE_BASE_URL = 'https://api.phonepe.com/apis/hermes'
else:
    PHONEPE_BASE_URL = 'https://api-preprod.phonepe.com/apis/pg-sandbox'

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

class ServiceBase(BaseModel):
    name: str
    description: str
    price: float
    duration: Optional[str] = None
    image: Optional[str] = None

class Service(ServiceBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    image: Optional[str] = None

class Product(ProductBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class OrderItem(BaseModel):
    type: str  # 'service' or 'product'
    item_id: str
    name: str
    price: float
    quantity: int = 1

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    customer_name: str
    customer_email: str
    customer_phone: Optional[str] = None
    items: List[OrderItem]
    total_amount: float
    payment_status: str = "pending"  # pending, completed, failed
    payment_intent_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

@api_router.get("/")
async def root():
    return {"message": "Nail Business API"}

@api_router.post("/services", response_model=Service)
async def create_service(service: ServiceBase):
    service_obj = Service(**service.model_dump())
    doc = service_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.services.insert_one(doc)
    return service_obj

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).to_list(1000)
    for service in services:
        if isinstance(service.get('created_at'), str):
            service['created_at'] = datetime.fromisoformat(service['created_at'])
    return services

@api_router.get("/services/{service_id}", response_model=Service)
async def get_service(service_id: str):
    service = await db.services.find_one({"id": service_id}, {"_id": 0})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    if isinstance(service.get('created_at'), str):
        service['created_at'] = datetime.fromisoformat(service['created_at'])
    return service

@api_router.put("/services/{service_id}", response_model=Service)
async def update_service(service_id: str, service: ServiceBase):
    existing = await db.services.find_one({"id": service_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Service not found")
    
    update_data = service.model_dump()
    await db.services.update_one({"id": service_id}, {"$set": update_data})
    
    updated = await db.services.find_one({"id": service_id}, {"_id": 0})
    if isinstance(updated.get('created_at'), str):
        updated['created_at'] = datetime.fromisoformat(updated['created_at'])
    return updated

@api_router.delete("/services/{service_id}")
async def delete_service(service_id: str):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}

@api_router.post("/products", response_model=Product)
async def create_product(product: ProductBase):
    product_obj = Product(**product.model_dump())
    doc = product_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.products.insert_one(doc)
    return product_obj

@api_router.get("/products", response_model=List[Product])
async def get_products():
    products = await db.products.find({}, {"_id": 0}).to_list(1000)
    for product in products:
        if isinstance(product.get('created_at'), str):
            product['created_at'] = datetime.fromisoformat(product['created_at'])
    return products

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if isinstance(product.get('created_at'), str):
        product['created_at'] = datetime.fromisoformat(product['created_at'])
    return product

@api_router.put("/products/{product_id}", response_model=Product)
async def update_product(product_id: str, product: ProductBase):
    existing = await db.products.find_one({"id": product_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = product.model_dump()
    await db.products.update_one({"id": product_id}, {"$set": update_data})
    
    updated = await db.products.find_one({"id": product_id}, {"_id": 0})
    if isinstance(updated.get('created_at'), str):
        updated['created_at'] = datetime.fromisoformat(updated['created_at'])
    return updated

@api_router.delete("/products/{product_id}")
async def delete_product(product_id: str):
    result = await db.products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product deleted successfully"}

@api_router.post("/contact", response_model=ContactForm)
async def submit_contact(contact: ContactForm):
    doc = contact.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    return contact

@api_router.get("/contacts", response_model=List[ContactForm])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get('created_at'), str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    return contacts

@api_router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload image to Cloudinary (if configured) or return base64"""
    if not CLOUDINARY_ENABLED:
        # Fallback: return base64 encoded image
        contents = await file.read()
        base64_image = base64.b64encode(contents).decode('utf-8')
        return {"url": f"data:image/{file.content_type.split('/')[-1]};base64,{base64_image}"}
    
    try:
        contents = await file.read()
        result = cloudinary.uploader.upload(contents)
        return {"url": result['secure_url']}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

# Order endpoints
@api_router.post("/orders", response_model=Order)
async def create_order(order: Order):
    doc = order.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.orders.insert_one(doc)
    return order

@api_router.get("/orders", response_model=List[Order])
async def get_orders():
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    for order in orders:
        if isinstance(order.get('created_at'), str):
            order['created_at'] = datetime.fromisoformat(order['created_at'])
        if isinstance(order.get('updated_at'), str):
            order['updated_at'] = datetime.fromisoformat(order['updated_at'])
    return orders

@api_router.get("/orders/{order_id}", response_model=Order)
async def get_order(order_id: str):
    order = await db.orders.find_one({"id": order_id}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if isinstance(order.get('created_at'), str):
        order['created_at'] = datetime.fromisoformat(order['created_at'])
    if isinstance(order.get('updated_at'), str):
        order['updated_at'] = datetime.fromisoformat(order['updated_at'])
    return order

@api_router.put("/orders/{order_id}/status")
async def update_order_status(order_id: str, payment_status: str, payment_intent_id: Optional[str] = None):
    update_data = {
        "payment_status": payment_status,
        "updated_at": datetime.now(timezone.utc).isoformat()
    }
    if payment_intent_id:
        update_data["payment_intent_id"] = payment_intent_id
    
    result = await db.orders.update_one({"id": order_id}, {"$set": update_data})
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": "Order status updated"}

# Payment endpoints
@api_router.post("/create-payment-intent")
async def create_payment_intent(amount: float, order_id: str):
    """Create a Stripe payment intent"""
    if not STRIPE_ENABLED:
        raise HTTPException(status_code=503, detail="Payment system not configured")
    
    try:
        intent = stripe.PaymentIntent.create(
            amount=int(amount * 100),  # Convert to cents
            currency="usd",
            metadata={"order_id": order_id}
        )
        return {"client_secret": intent.client_secret, "payment_intent_id": intent.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Payment failed: {str(e)}")

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: dict):
    """Handle Stripe webhook events"""
    if not STRIPE_ENABLED:
        raise HTTPException(status_code=503, detail="Payment system not configured")
    
    event_type = request.get('type')
    
    if event_type == 'payment_intent.succeeded':
        payment_intent = request['data']['object']
        order_id = payment_intent['metadata'].get('order_id')
        
        if order_id:
            await db.orders.update_one(
                {"id": order_id},
                {"$set": {
                    "payment_status": "completed",
                    "payment_intent_id": payment_intent['id'],
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }}
            )
    
    elif event_type == 'payment_intent.payment_failed':
        payment_intent = request['data']['object']
        order_id = payment_intent['metadata'].get('order_id')
        
        if order_id:
            await db.orders.update_one(
                {"id": order_id},
                {"$set": {
                    "payment_status": "failed",
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }}
            )
    
    return {"status": "success"}

# PhonePe Payment Integration
def generate_phonepe_checksum(payload: str) -> str:
    """Generate X-VERIFY checksum for PhonePe"""
    checksum_string = payload + "/pg/v1/pay" + PHONEPE_SALT_KEY
    sha256_hash = hashlib.sha256(checksum_string.encode()).hexdigest()
    return f"{sha256_hash}###{PHONEPE_SALT_INDEX}"

@api_router.post("/phonepe/initiate")
async def initiate_phonepe_payment(order_id: str, amount: float, customer_name: str, customer_phone: str):
    """Initiate PhonePe payment"""
    if not PHONEPE_ENABLED:
        raise HTTPException(status_code=503, detail="PhonePe not configured")
    
    # Generate unique transaction ID
    transaction_id = f"TXN_{order_id}_{int(datetime.now().timestamp())}"
    
    # Create payment payload
    payload = {
        "merchantId": PHONEPE_MERCHANT_ID,
        "merchantTransactionId": transaction_id,
        "merchantUserId": f"USER_{customer_phone}",
        "amount": int(amount * 100),  # Convert to paise
        "redirectUrl": PHONEPE_REDIRECT_URL,
        "redirectMode": "POST",
        "callbackUrl": PHONEPE_CALLBACK_URL,
        "mobileNumber": customer_phone,
        "paymentInstrument": {
            "type": "PAY_PAGE"
        }
    }
    
    # Encode payload to base64
    payload_json = json.dumps(payload)
    payload_base64 = base64.b64encode(payload_json.encode()).decode()
    
    # Generate checksum
    checksum = generate_phonepe_checksum(payload_base64)
    
    # Make API request
    headers = {
        "Content-Type": "application/json",
        "X-VERIFY": checksum
    }
    
    request_data = {
        "request": payload_base64
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{PHONEPE_BASE_URL}/pg/v1/pay",
                json=request_data,
                headers=headers
            )
            response_data = response.json()
        
        if response_data.get('success'):
            # Store transaction details in order
            await db.orders.update_one(
                {"id": order_id},
                {"$set": {
                    "payment_provider": "phonepe",
                    "transaction_id": transaction_id,
                    "payment_status": "pending",
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }}
            )
            
            return {
                "success": True,
                "payment_url": response_data['data']['instrumentResponse']['redirectInfo']['url'],
                "transaction_id": transaction_id
            }
        else:
            raise HTTPException(status_code=400, detail=response_data.get('message', 'Payment initiation failed'))
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PhonePe error: {str(e)}")

@api_router.post("/phonepe/callback")
async def phonepe_callback(request: dict):
    """Handle PhonePe callback"""
    if not PHONEPE_ENABLED:
        raise HTTPException(status_code=503, detail="PhonePe not configured")
    
    try:
        # Verify checksum
        response_base64 = request.get('response')
        checksum = request.get('checksum')
        
        # Decode response
        response_json = base64.b64decode(response_base64).decode()
        response_data = json.loads(response_json)
        
        # Verify checksum
        expected_checksum = hashlib.sha256(
            (response_base64 + "/pg/v1/pay" + PHONEPE_SALT_KEY).encode()
        ).hexdigest() + f"###{PHONEPE_SALT_INDEX}"
        
        if checksum != expected_checksum:
            raise HTTPException(status_code=400, detail="Invalid checksum")
        
        # Extract transaction details
        transaction_id = response_data.get('data', {}).get('merchantTransactionId')
        payment_state = response_data.get('code')
        
        # Extract order_id from transaction_id
        order_id = transaction_id.split('_')[1] if transaction_id else None
        
        if order_id:
            if payment_state == 'PAYMENT_SUCCESS':
                await db.orders.update_one(
                    {"id": order_id},
                    {"$set": {
                        "payment_status": "completed",
                        "phonepe_transaction_id": response_data.get('data', {}).get('transactionId'),
                        "updated_at": datetime.now(timezone.utc).isoformat()
                    }}
                )
            else:
                await db.orders.update_one(
                    {"id": order_id},
                    {"$set": {
                        "payment_status": "failed",
                        "updated_at": datetime.now(timezone.utc).isoformat()
                    }}
                )
        
        return {"status": "success", "code": payment_state}
    
    except Exception as e:
        logger.error(f"PhonePe callback error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/phonepe/status/{transaction_id}")
async def check_phonepe_status(transaction_id: str):
    """Check PhonePe payment status"""
    if not PHONEPE_ENABLED:
        raise HTTPException(status_code=503, detail="PhonePe not configured")
    
    # Generate checksum for status check
    checksum_string = f"/pg/v1/status/{PHONEPE_MERCHANT_ID}/{transaction_id}" + PHONEPE_SALT_KEY
    checksum = hashlib.sha256(checksum_string.encode()).hexdigest() + f"###{PHONEPE_SALT_INDEX}"
    
    headers = {
        "Content-Type": "application/json",
        "X-VERIFY": checksum,
        "X-MERCHANT-ID": PHONEPE_MERCHANT_ID
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{PHONEPE_BASE_URL}/pg/v1/status/{PHONEPE_MERCHANT_ID}/{transaction_id}",
                headers=headers
            )
            return response.json()
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Status check failed: {str(e)}")

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()