# PhonePe Payment Integration Setup

## Why PhonePe?
- **Popular in India** - 400M+ users
- **Low fees** - 1.99% per transaction (lower than Stripe)
- **UPI support** - Direct UPI payments
- **Multiple payment methods** - Cards, UPI, Wallets, NetBanking
- **Test mode available** - Free testing with sandbox

## Setup Steps

### 1. Register as PhonePe Merchant

**For Testing (Sandbox):**
1. Go to https://business.phonepe.com/
2. Sign up for merchant account
3. Request sandbox access via support

**For Production:**
1. Complete KYC verification
2. Submit business documents
3. Wait for approval (2-3 days)

### 2. Get API Credentials

After approval, you'll receive:
- **Merchant ID** - Your unique merchant identifier
- **Salt Key** - Secret key for checksum generation
- **Salt Index** - Usually "1"

### 3. Update Backend Configuration

Edit `backend/.env`:

```env
# PhonePe Configuration
PHONEPE_MERCHANT_ID=your_merchant_id_here
PHONEPE_SALT_KEY=your_salt_key_here
PHONEPE_SALT_INDEX=1
PHONEPE_MODE=TEST
PHONEPE_REDIRECT_URL=http://localhost:3000/payment/callback
PHONEPE_CALLBACK_URL=http://localhost:8000/api/phonepe/callback
```

**For Production:**
```env
PHONEPE_MODE=PROD
PHONEPE_REDIRECT_URL=https://yourdomain.com/payment/callback
PHONEPE_CALLBACK_URL=https://your-backend.com/api/phonepe/callback
```

### 4. Install Dependencies

```bash
cd backend
pip3 install httpx
```

### 5. Restart Backend

```bash
cd backend
uvicorn server:app --reload --port 8000
```

## API Endpoints

### 1. Initiate Payment
```http
POST /api/phonepe/initiate
Content-Type: application/json

{
  "order_id": "order_123",
  "amount": 500.00,
  "customer_name": "John Doe",
  "customer_phone": "9876543210"
}

Response:
{
  "success": true,
  "payment_url": "https://phonepe.com/pay/...",
  "transaction_id": "TXN_order_123_1234567890"
}
```

### 2. Check Payment Status
```http
GET /api/phonepe/status/{transaction_id}

Response:
{
  "success": true,
  "code": "PAYMENT_SUCCESS",
  "data": {
    "merchantTransactionId": "TXN_...",
    "transactionId": "T2401...",
    "amount": 50000,
    "state": "COMPLETED"
  }
}
```

### 3. Callback Handler
```http
POST /api/phonepe/callback
(Automatically called by PhonePe after payment)
```

## Payment Flow

1. **Customer initiates payment**
   - Frontend calls `/api/orders` to create order
   - Frontend calls `/api/phonepe/initiate` with order details

2. **Redirect to PhonePe**
   - Backend returns `payment_url`
   - Frontend redirects customer to PhonePe payment page

3. **Customer completes payment**
   - Customer selects payment method (UPI/Card/Wallet)
   - Completes payment on PhonePe

4. **PhonePe processes payment**
   - PhonePe calls your callback URL
   - Backend updates order status

5. **Customer redirected back**
   - PhonePe redirects to your `redirect_url`
   - Frontend shows success/failure message

## Testing in Sandbox Mode

### Test Credentials
When `PHONEPE_MODE=TEST`, use PhonePe sandbox:

**Test UPI IDs:**
- Success: `success@ybl`
- Failure: `failure@ybl`

**Test Cards:**
- Success: Any card with CVV 123
- Failure: Any card with CVV 000

**Test Phone Numbers:**
- Any 10-digit number works in sandbox

### Test Flow
1. Initiate payment with test credentials
2. You'll be redirected to PhonePe test page
3. Select payment method
4. Use test credentials above
5. Payment will succeed/fail based on test data

## Production Checklist

Before going live:

- [ ] Complete KYC verification
- [ ] Get production credentials
- [ ] Update `PHONEPE_MODE=PROD`
- [ ] Update redirect and callback URLs to production domains
- [ ] Test with small real amount
- [ ] Set up webhook monitoring
- [ ] Add error logging
- [ ] Test refund flow

## Pricing

**Transaction Fees:**
- UPI: 1.99% (capped at ₹5)
- Cards: 1.99%
- Wallets: 1.99%
- NetBanking: 1.99%

**No hidden costs:**
- No setup fee
- No monthly fee
- No maintenance fee

## Security Features

1. **Checksum Verification** - All requests verified with SHA256
2. **HTTPS Only** - All communication encrypted
3. **PCI DSS Compliant** - Card data never touches your server
4. **3D Secure** - Additional authentication for cards

## Common Issues

### Issue: "Merchant not found"
**Solution:** Check `PHONEPE_MERCHANT_ID` in `.env`

### Issue: "Invalid checksum"
**Solution:** Verify `PHONEPE_SALT_KEY` and `PHONEPE_SALT_INDEX`

### Issue: "Callback not received"
**Solution:** 
- Ensure callback URL is publicly accessible
- Check firewall settings
- Verify URL in PhonePe dashboard

### Issue: "Payment stuck in pending"
**Solution:** Call status check API to get latest status

## Support

- **Documentation:** https://developer.phonepe.com/
- **Support Email:** support@phonepe.com
- **Dashboard:** https://business.phonepe.com/

## Alternative Payment Gateways for India

If PhonePe doesn't work for you:

1. **Razorpay** - Most popular, 2% fees
2. **Paytm** - 1.99% fees, large user base
3. **Cashfree** - 1.95% fees, good API
4. **Instamojo** - Good for small businesses
5. **CCAvenue** - Oldest, supports 200+ payment options

## Database Schema

Orders collection now includes:
```javascript
{
  id: "order_123",
  customer_name: "John Doe",
  customer_email: "john@example.com",
  customer_phone: "9876543210",
  items: [...],
  total_amount: 500.00,
  payment_status: "pending|completed|failed",
  payment_provider: "phonepe",
  transaction_id: "TXN_order_123_1234567890",
  phonepe_transaction_id: "T2401...",
  created_at: "2025-01-26T...",
  updated_at: "2025-01-26T..."
}
```
