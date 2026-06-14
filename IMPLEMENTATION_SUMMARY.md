# ShopHub - Deployment Guide

## Deploying to Production

This guide covers deploying your ShopHub e-commerce application to production servers.

---

## Deployment Options

### Option 1: Deploy Backend to Vercel (Recommended)

Vercel is Node.js-optimized and free to start.

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Prepare Backend
```bash
cd backend
# Make sure .env has production values
# MONGODB_URI should point to production MongoDB
# SESSION_SECRET should be a strong, random string
```

#### Step 3: Deploy
```bash
vercel --prod
# Follow prompts to deploy
# Vercel will assign you a URL like: https://your-project.vercel.app
```

#### Step 4: Update Environment Variables
In Vercel Dashboard:
1. Go to your project settings
2. Add environment variables:
   - `MONGODB_URI` = your production MongoDB connection
   - `SESSION_SECRET` = strong random string
   - `NODE_ENV` = production

#### Step 5: Update Frontend API URL
Edit `frontend/js/api.js`:
```javascript
const BASE_URL = 'https://your-project.vercel.app/api';
```

---

### Option 2: Deploy Backend to Railway

Railway offers free tier and easy deployment.

#### Step 1: Sign Up
- Go to https://railway.app
- Sign up with GitHub

#### Step 2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub"
3. Connect your GitHub repo
4. Select the repository

#### Step 3: Configure
1. Add environment variables:
   - `MONGODB_URI`
   - `SESSION_SECRET`
   - `NODE_ENV=production`
2. Set start command: `npm start`

#### Step 4: Deploy
- Railway auto-deploys on GitHub push
- Get your URL from Railway dashboard

---

### Option 3: Deploy Backend to Heroku

Heroku is simple and supports Node.js natively.

#### Step 1: Install Heroku CLI
```bash
# macOS/Linux
brew tap heroku/brew && brew install heroku

# Windows
# Download from https://devcenter.heroku.com/articles/heroku-cli
```

#### Step 2: Create Heroku App
```bash
heroku login
heroku create your-app-name
```

#### Step 3: Add Environment Variables
```bash
heroku config:set MONGODB_URI=your-mongodb-uri
heroku config:set SESSION_SECRET=your-secret
heroku config:set NODE_ENV=production
```

#### Step 4: Deploy
```bash
# From backend directory
git push heroku main
```

---

### Option 4: Deploy Backend to AWS EC2

For more control and scalability.

#### Step 1: Launch EC2 Instance
1. AWS Console → EC2 → Launch Instance
2. Select Ubuntu 20.04 LTS
3. Choose instance type (t3.micro is free eligible)
4. Configure security groups:
   - Allow SSH (22)
   - Allow HTTP (80)
   - Allow HTTPS (443)

#### Step 2: Connect & Setup
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB connection (already remote, no install needed)

# Clone your repo or copy files
git clone your-repo-url
cd your-repo/backend

# Install dependencies
npm install

# Create .env
nano .env
# Add your configuration
```

#### Step 3: Setup Process Manager
```bash
# Install PM2
sudo npm install -g pm2

# Start app
pm2 start server.js --name shophub

# Auto-start on reboot
pm2 startup
pm2 save
```

#### Step 4: Setup Nginx Reverse Proxy
```bash
sudo apt install nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/default

# Add configuration for port 5000 → 80
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable nginx
sudo systemctl restart nginx
```

---

## Frontend Deployment Options

### Option 1: Same Server as Backend

The backend already serves the frontend. No separate deployment needed!

Your app is at: `https://your-backend-url.com`

### Option 2: Deploy to Vercel (Static)

Serve just the frontend files.

#### Step 1: Create vercel.json
```json
{
  "buildCommand": "echo 'No build needed'",
  "outputDirectory": "frontend"
}
```

#### Step 2: Deploy Frontend
```bash
cd frontend
vercel --prod
```

### Option 3: Deploy to Netlify

#### Step 1: Create netlify.toml
```toml
[build]
  command = "echo 'No build needed'"
  publish = "frontend"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Step 2: Deploy
- Connect GitHub repo to Netlify
- Auto-deploys on push

### Option 4: Deploy to GitHub Pages

Free hosting for static sites.

```bash
# Copy frontend to docs folder
cp -r frontend/* docs/

# Commit and push
git add .
git commit -m "Deploy frontend"
git push origin main
```

---

## MongoDB Atlas Production Setup

### Step 1: Upgrade Cluster (if needed)
- Free tier is fine for testing
- Upgrade to paid for production reliability

### Step 2: Enable Backups
- MongoDB Atlas → Backup & Restore
- Set automated backups daily

### Step 3: Configure Access
- IP Whitelist → Add your production server IP
- Or allow all IPs (0.0.0.0/0) for simplicity

### Step 4: Monitor
- Set up alerts for unusual activity
- Monitor cluster performance metrics

---

## SSL/HTTPS Setup

### Using Vercel
- Automatic SSL for vercel.app domains
- Custom domains: Vercel handles automatically

### Using Let's Encrypt (for other hosting)
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
sudo certbot renew --dry-run
```

---

## Pre-Deployment Checklist

- [ ] Update `backend/.env` with production values
- [ ] Update `frontend/js/api.js` with production API URL
- [ ] Test all features in development
- [ ] Set up MongoDB backup
- [ ] Configure SSL/HTTPS
- [ ] Set up monitoring/logging
- [ ] Create deployment documentation
- [ ] Test login with production server
- [ ] Test order processing
- [ ] Verify cart functionality

---

## Post-Deployment Testing

### Test Endpoints
```bash
# Test health
curl https://your-domain.com/api/auth/user

# Test products
curl https://your-domain.com/api/products

# Test seed (if needed)
curl -X POST https://your-domain.com/api/seed
```

### Monitor Logs
- Watch application logs for errors
- Monitor MongoDB for slow queries
- Check server resource usage

---

## Scaling Tips

### Database
- Use MongoDB indexes on frequently queried fields
- Monitor slow queries with MongoDB Atlas
- Consider sharding for large datasets

### Backend
- Enable caching with Redis
- Implement rate limiting
- Use CDN for static assets

### Frontend
- Minify CSS/JS
- Compress images
- Cache static files

---

## Environment Variables Summary

### Required
- `MONGODB_URI` - MongoDB Atlas connection string
- `SESSION_SECRET` - Strong random secret key

### Optional
- `NODE_ENV` - Set to "production"
- `PORT` - Server port (default 5000)

### Example Production .env
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
SESSION_SECRET=aB1$cD2@eF3#gH4%iJ5^kL6&mN7*oP8(qR9)sT0!uV1
NODE_ENV=production
PORT=5000
```

---

## Troubleshooting Deployment

### "Cannot connect to MongoDB"
- Check MongoDB Atlas whitelist includes your server IP
- Verify connection string is correct
- Check database user exists

### "CORS errors"
- Update frontend API URL to match backend domain
- Check backend CORS configuration for your domain

### "High latency"
- Check server/database are geographically close
- Optimize database indexes
- Implement caching

### "Server crashes"
- Check PM2 logs: `pm2 logs`
- Monitor server resources: `top`
- Check application error logs

---

## Monitoring & Maintenance

### Setup Monitoring
1. **Server**: CloudWatch, NewRelic, or DataDog
2. **Database**: MongoDB Atlas built-in monitoring
3. **Application**: Sentry for error tracking

### Regular Maintenance
- Monitor disk space
- Update dependencies monthly
- Review security advisories
- Backup database regularly
- Check server logs weekly

### Performance Optimization
- Enable gzip compression
- Implement rate limiting
- Cache frequently accessed data
- Optimize database queries

---

## Cost Estimation

### Free Options
- Vercel/Railway backend: Free tier
- MongoDB Atlas: Free tier (512MB)
- GitHub Pages frontend: Free
- Total: $0/month

### Small Production
- Vercel backend: $0-20/month
- MongoDB Atlas: $57/month (M2 cluster)
- Custom domain: $10/month
- Total: ~$70-80/month

### Scaling
- Each tier grows based on traffic
- MongoDB charges for data size and usage
- CDN adds cost but improves performance

---

## Getting Help

### Deployment Issues
- Check platform-specific documentation
- Review server logs
- Test API endpoints manually
- Verify environment variables

### Performance Issues
- Monitor database performance
- Check application logs
- Profile slow endpoints
- Optimize queries

---

## Next Steps After Deployment

1. **Monitor**: Watch for errors and performance issues
2. **Iterate**: Gather user feedback and improve
3. **Scale**: Add features based on usage patterns
4. **Secure**: Regular security audits
5. **Optimize**: Continuous performance tuning

---

**Your ShopHub e-commerce is ready for the world!** 🚀

Questions? Check the main documentation files or the deployment platform's docs.
