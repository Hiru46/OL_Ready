# 🚀 OL Ready - Deployment Guide

Complete guide to deploy OL Ready to production.

## Prerequisites

- GitHub repository (for version control)
- Vercel account (for frontend hosting)
- Railway/Heroku account (for backend hosting)
- MongoDB Atlas account (for database)

## Phase 1: Pre-Deployment Setup

### 1.1 Create GitHub Repository

```bash
cd ~/OL_Ready

# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: OL Ready Platform"

# Create repository on GitHub
# Then push:
git remote add origin https://github.com/yourusername/ol-ready.git
git push -u origin main
```

### 1.2 Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster named "ol-ready"
3. Create database user:
   - Username: `olready_user`
   - Password: (generate strong password)
4. Whitelist IP addresses (or allow 0.0.0.0/0 for testing)
5. Copy connection string:
   ```
   mongodb+srv://olready_user:password@cluster.mongodb.net/ol_ready?retryWrites=true&w=majority
   ```

### 1.3 Prepare Environment Variables

**Backend (.env)**:

```env
MONGODB_URI=mongodb+srv://olready_user:password@cluster.mongodb.net/ol_ready
JWT_SECRET=your_very_secure_random_string_here_minimum_32_chars
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-domain.com
```

**Frontend (.env)**:

```env
VITE_API_URL=https://api.your-domain.com
```

## Phase 2: Backend Deployment (Railway)

### 2.1 Deploy to Railway

1. Go to [Railway.app](https://railway.app)
2. Connect GitHub repository
3. Select `backend` directory as root
4. Add environment variables from `.env`

**Step-by-step**:

```bash
# 1. Login to Railway CLI
railway login

# 2. Initialize Railway project
railway init

# 3. Set environment variables via CLI
railway variable add MONGODB_URI mongodb+srv://...
railway variable add JWT_SECRET your_secret_key
railway variable add NODE_ENV production

# 4. Deploy
railway up
```

### 2.2 Verify Backend Deployment

```bash
# Replace with your Railway URL
curl https://your-railway-app.railway.app/api/health

# Should return:
# {"status":"OK","message":"OL Ready API is running"}
```

### 2.3 Backend Pre-Production Checklist

- [ ] Test all API endpoints
- [ ] Verify MongoDB connection
- [ ] Check error handling
- [ ] Validate JWT authentication
- [ ] Set up logging
- [ ] Enable CORS for frontend domain
- [ ] Configure rate limiting

## Phase 3: Frontend Deployment (Vercel)

### 3.1 Deploy to Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Connect GitHub repository
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: `frontend`

### 3.2 Set Environment Variables in Vercel

1. Go to Project Settings → Environment Variables
2. Add:
   ```
   VITE_API_URL=https://your-railway-api.railway.app
   ```

### 3.3 Deploy

```bash
# Via Vercel CLI
vercel deploy --prod

# Or push to GitHub - Vercel auto-deploys on push
```

### 3.4 Configure Custom Domain

In Vercel dashboard:

1. Settings → Domains
2. Add your custom domain
3. Update DNS records
4. Wait for SSL certificate

## Phase 4: Post-Deployment

### 4.1 Seed Production Data

```bash
# SSH into Railway backend or run locally
NODE_ENV=production node seed.js
```

Or manually add past papers:

```bash
curl -X POST https://api.your-domain.com/api/papers \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "<subjectId>",
    "year": 2023,
    "month": "August",
    "category": "past_paper"
  }'
```

### 4.2 Testing Production

```bash
# Test registration
curl -X POST https://api.your-domain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"password123"}'

# Test login
curl -X POST https://api.your-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 4.3 Setup SSL/HTTPS

- Vercel: Automatic
- Railway: Automatic with custom domain

## Phase 5: Monitoring

### 5.1 Set Up Monitoring

**Sentry (Error Tracking)**:

```javascript
// backend/server.js
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "your_sentry_dsn",
  environment: "production",
  tracesSampleRate: 0.1,
});
```

**Better Stack (Uptime Monitoring)**:

1. Go to betterstack.com
2. Monitor endpoints:
   - `https://api.your-domain.com/api/health`
   - `https://your-domain.com`

### 5.2 Analytics

**Google Analytics** (Frontend):

```html
<!-- Add to index.html -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
```

### 5.3 Performance Monitoring

**Using Vercel Analytics**:

1. Dashboard → Analytics
2. Monitor Core Web Vitals

## Phase 6: Security

### 6.1 Security Checklist

- [ ] Change all default credentials
- [ ] Enable HTTPS/SSL on both frontend and backend
- [ ] Set strong JWT_SECRET
- [ ] Enable MongoDB authentication
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable HSTS headers
- [ ] Regular security audits

### 6.2 Backend Security Headers

```javascript
// server.js - Already included with helmet()
import helmet from "helmet";
app.use(helmet());
```

### 6.3 Database Security

MongoDB Atlas:

1. Settings → Network Access
   - Whitelist your server IP
   - Whitelist backend server IP
2. Database Access
   - Strong password for db user
   - Least privilege principle

### 6.4 API Rate Limiting

```bash
npm install express-rate-limit

# Then in server.js:
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})

app.use('/api/', limiter)
```

## Phase 7: CI/CD Pipeline

### 7.1 GitHub Actions (Automatic Testing)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy OL Ready

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"

      - name: Install and test backend
        run: |
          cd backend
          npm install
          npm test

      - name: Install and test frontend
        run: |
          cd frontend
          npm install
          npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          npm install -g vercel
          vercel deploy --prod --token $VERCEL_TOKEN
```

### 7.2 Set GitHub Secrets

1. Go to Repository Settings → Secrets
2. Add:
   - `VERCEL_TOKEN`
   - `RAILWAY_TOKEN`
   - `MONGODB_URI`

## Phase 8: Maintenance

### 8.1 Regular Backups

**MongoDB Atlas**:

- Automatic daily backups
- Retention: 35 days

**Manual backup**:

```bash
mongoexport --uri "mongodb+srv://..." \
  --out backup_$(date +%Y%m%d_%H%M%S).json
```

### 8.2 Database Optimization

Monthly:

```bash
# Rebuild indexes
db.users.reIndex()
db.papers.reIndex()
db.results.reIndex()

# Check database size
db.stats()
```

### 8.3 Dependency Updates

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Major version updates
npm install package@latest
```

### 8.4 Performance Optimization

Monitor and optimize:

- API response times (target: <300ms)
- Database query times (target: <100ms)
- Frontend Lighthouse score (target: >90)

## Phase 9: Scaling

### 9.1 When to Scale

- API response time > 500ms
- Database CPU > 80%
- Storage > 80% of quota
- Concurrent users > 1000

### 9.2 Scaling Strategies

**Backend**:

- Upgrade Railway plan
- Add horizontal scaling
- Implement caching (Redis)

**Database**:

- Upgrade MongoDB tier
- Add read replicas
- Index optimization

**Frontend**:

- Enable Vercel's Edge Functions
- Add CDN caching
- Optimize images

## Phase 10: Disaster Recovery

### 10.1 Backup Recovery Plan

```bash
# Restore from backup
mongorestore --uri "mongodb+srv://..." \
  --archive=backup.archive
```

### 10.2 Failover Procedures

1. **Database**: MongoDB Atlas automatic failover
2. **Backend**: Deploy to new Railway instance
3. **Frontend**: Vercel automatic deployment

### 10.3 Communication Plan

- Status page: [statuspage.io](https://statuspage.io)
- Notify users of downtime
- Post-incident analysis

## Phase 11: Cost Optimization

### Typical Monthly Costs

| Service       | Usage                        | Cost        |
| ------------- | ---------------------------- | ----------- |
| Vercel        | Frontend hosting + functions | $20-50      |
| Railway       | Backend server               | $10-50      |
| MongoDB Atlas | Database                     | $10-100     |
| Domain        | Custom domain                | $10-15      |
| **TOTAL**     | -                            | **$50-215** |

### Cost Reduction

- Use free tier during development
- Implement aggressive caching
- Optimize database queries
- Archive old test results

## Deployment Checklist

- [ ] GitHub repository set up
- [ ] MongoDB Atlas database configured
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Custom domain configured
- [ ] SSL certificates active
- [ ] Environment variables set
- [ ] Database seeded with initial data
- [ ] All API endpoints tested
- [ ] Frontend rendering correctly
- [ ] Performance monitoring enabled
- [ ] Error tracking set up
- [ ] Backups configured
- [ ] Security headers enabled
- [ ] Rate limiting implemented

## Post-Deployment Monitoring URLs

```
API Health: https://api.yourdomain.com/api/health
Frontend: https://yourdomain.com
Database: MongoDB Atlas dashboard
Analytics: Vercel Analytics dashboard
Errors: Sentry dashboard
Uptime: Better Stack dashboard
```

## Troubleshooting Deployment

### Issue: CORS errors

**Solution**: Update `CLIENT_URL` in backend `.env`

### Issue: 502 Bad Gateway

**Solution**: Check Railway backend logs and restart

### Issue: Database connection fails

**Solution**: Whitelist IP in MongoDB Atlas network access

### Issue: Slow API responses

**Solution**: Add database indexes and enable caching

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- MongoDB Docs: https://docs.mongodb.com
- Express.js: https://expressjs.com
- React: https://react.dev

---

**For production deployment support**: deployment@olready.com
