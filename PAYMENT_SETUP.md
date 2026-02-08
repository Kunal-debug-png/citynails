# Payment Integration Setup (Stripe)

## Why Stripe?
- **Free to set up** - No monthly fees
- **Pay per transaction** - 2.9% + $0.30 per successful charge
- **Test mode** - Test payments without real money
- **Easy integration** - Well documented

## Setup Steps

### 1. Create Stripe Account
1. Go to https://stripe.com
2. Sign up for free
3. Verify your email

### 2. Get API Keys
1. Go to Dashboard → Developers → API Keys
2. Copy your **Publishable key** (starts with `pk_test_`)
3. Copy your **Secret key** (starts with `sk_test_`)

### 3. Update Backend Configuration

Edit `backend/.env`:
```env
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
```

### 4. Update Frontend Configuration

Edit `frontend/.env`:
```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
```

### 5. Install Stripe in Frontend

```bash
cd frontend
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 6. Restart Servers

```bash
# Backend
cd backend
uvicorn server:app --reload --port 8000

# Frontend (in new terminal)
cd frontend
npm start
```

## Testing Payments

Use these test card numbers in test mode:

- **Success:** 4242 4242 4242 4242
- **Decline:** 4000 0000 0000 0002
- **3D Secure:** 4000 0025 0000 3155

Use any:
- Future expiry date (e.g., 12/34)
- Any 3-digit CVC
- Any ZIP code

## API Endpoints Added

### Create Order
```
POST /api/orders
Body: {
  customer_name, customer_email, items[], total_amount
}
```

### Create Payment Intent
```
POST /api/create-payment-intent
Body: { amount, order_id }
Returns: { client_secret, payment_intent_id }
```

### Get Orders
```
GET /api/orders
GET /api/orders/{order_id}
```

### Update Order Status
```
PUT /api/orders/{order_id}/status
Body: { payment_status, payment_intent_id }
```

## Database Collections

Your MongoDB now has these collections:
- **services** - Nail services offered
- **products** - Products for sale
- **contacts** - Contact form submissions
- **orders** - Customer orders with payment status

## Order Flow

1. Customer adds items to cart
2. Frontend creates order via `/api/orders`
3. Frontend requests payment intent via `/api/create-payment-intent`
4. Customer enters card details (Stripe handles securely)
5. Payment succeeds → Order status updated to "completed"
6. Payment fails → Order status updated to "failed"

## Production Checklist

Before going live:
1. Switch to **Live mode** in Stripe Dashboard
2. Update API keys to live keys (start with `pk_live_` and `sk_live_`)
3. Set up webhook endpoint in Stripe Dashboard
4. Add webhook secret to `.env`
5. Test with real card (small amount)

## Webhook Setup (For Production)

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-backend-url.com/api/webhook/stripe`
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
4. Copy webhook signing secret
5. Add to `.env`: `STRIPE_WEBHOOK_SECRET=whsec_...`

## Alternative Payment Options

If you prefer other payment providers:
- **PayPal** - Similar fees, widely recognized
- **Square** - Good for in-person + online
- **Razorpay** - Popular in India
- **Paddle** - Handles taxes automatically

## Free Tier Limits

Stripe has NO free tier limits! You only pay per transaction:
- 2.9% + $0.30 per successful card charge
- No setup fees
- No monthly fees
- No hidden costs
