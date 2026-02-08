# MongoDB Atlas Setup (Free)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" on your cluster
5. Add your IP address (or use 0.0.0.0/0 for all IPs)
6. Create a database user with username and password
7. Choose "Connect your application"
8. Copy the connection string (looks like: mongodb+srv://username:password@cluster.mongodb.net/)
9. Replace <password> with your actual password
10. Add your database name at the end: mongodb+srv://username:password@cluster.mongodb.net/nail_business

Then update backend/.env with your connection string.
