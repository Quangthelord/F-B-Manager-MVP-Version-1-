# 🚀 **Complete Setup Guide: MongoDB + ChatGPT API Integration**

## 📋 **What You Need to Prepare**

### **1. Prerequisites** ✅

#### **MongoDB Setup**
- **MongoDB Atlas Account** (Cloud) OR **Local MongoDB Installation**
- **Database Connection String**
- **Database Name**: `fb_scheduler`

#### **OpenAI/ChatGPT Setup**
- **OpenAI API Account** (https://platform.openai.com/)
- **API Key** with sufficient credits
- **Model Access**: GPT-4 or GPT-3.5-turbo

#### **Development Environment**
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Git** for version control

---

## 🛠️ **Step-by-Step Implementation**

### **Step 1: Backend Setup**

#### **1.1 Install Backend Dependencies**
```bash
cd backend
npm install
```

#### **1.2 Configure Environment Variables**
Create `.env` file in `backend/` directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/fb_scheduler
MONGODB_URI_PROD=mongodb+srv://username:password@cluster.mongodb.net/fb_scheduler

# OpenAI/ChatGPT Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4
OPENAI_MAX_TOKENS=2000

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=info
```

#### **1.3 Start Backend Server**
```bash
cd backend
npm run dev
```

### **Step 2: Frontend Integration**

#### **2.1 Update Frontend Environment**
Create `.env` file in root directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_OPENAI_ENABLED=true
```

#### **2.2 Install Additional Frontend Dependencies**
```bash
npm install axios
```

#### **2.3 Start Frontend Application**
```bash
npm start
```

---

## 🔧 **Configuration Details**

### **MongoDB Configuration**

#### **Local MongoDB**
```bash
# Install MongoDB locally
# Windows: Download from mongodb.com
# Mac: brew install mongodb-community
# Linux: sudo apt install mongodb

# Start MongoDB service
mongod --dbpath /path/to/data/db
```

#### **MongoDB Atlas (Recommended)**
1. **Create Account**: https://cloud.mongodb.com/
2. **Create Cluster**: Free tier available
3. **Get Connection String**:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/fb_scheduler
   ```
4. **Set Network Access**: Allow your IP or `0.0.0.0/0`
5. **Create Database User**: Username/password for connection

### **OpenAI API Configuration**

#### **1. Get API Key**
1. **Sign Up**: https://platform.openai.com/
2. **Add Payment Method**: Required for API usage
3. **Generate API Key**: https://platform.openai.com/api-keys
4. **Set Usage Limits**: Monitor costs

#### **2. API Key Security**
```env
# Never commit API keys to git
OPENAI_API_KEY=sk-your-actual-api-key-here
```

#### **3. Cost Management**
- **GPT-4**: ~$0.03 per 1K tokens
- **GPT-3.5-turbo**: ~$0.002 per 1K tokens
- **Set Usage Alerts**: Monitor spending

---

## 🗄️ **Database Schema**

### **Staff Collection**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  role: String,
  skills: [String],
  experience: Number,
  availability: {
    monday: Boolean,
    tuesday: Boolean,
    // ... other days
  },
  preferredShifts: String,
  hourlyRate: Number,
  status: String,
  notes: String,
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### **Schedule Collection**
```javascript
{
  _id: ObjectId,
  weekStart: Date,
  weekEnd: Date,
  shifts: [{
    staffId: ObjectId,
    day: String,
    shiftType: String,
    startTime: String,
    endTime: String,
    hours: Number,
    notes: String
  }],
  constraints: {
    maxHoursPerWeek: Number,
    minStaffPerShift: Number,
    maxStaffPerShift: Number,
    preferredShifts: [String],
    blackoutDates: [Date]
  },
  status: String,
  totalHours: Number,
  totalStaff: Number,
  aiGenerated: Boolean,
  aiPrompt: String,
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 **API Endpoints**

### **AI Endpoints**
```
POST /api/ai/generate-schedule
POST /api/ai/staff-recommendations
GET  /api/ai/validate-api-key
GET  /api/ai/usage-stats
POST /api/ai/optimize-schedule/:id
```

### **Staff Endpoints**
```
GET    /api/staff
GET    /api/staff/:id
POST   /api/staff
PUT    /api/staff/:id
DELETE /api/staff/:id
```

### **Schedule Endpoints**
```
GET    /api/schedule
GET    /api/schedule/:id
POST   /api/schedule
PUT    /api/schedule/:id
DELETE /api/schedule/:id
GET    /api/schedule/week
```

---

## 🧪 **Testing the Integration**

### **1. Test Backend Health**
```bash
curl http://localhost:5000/api/health
```

### **2. Test MongoDB Connection**
```bash
# Check server logs for "✅ Connected to MongoDB"
```

### **3. Test OpenAI API**
```bash
curl -X GET http://localhost:5000/api/ai/validate-api-key \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### **4. Test AI Schedule Generation**
```javascript
// Using the frontend API service
import { aiService } from './src/services/api';

const testSchedule = await aiService.generateSchedule(
  ['staff_id_1', 'staff_id_2'],
  {
    maxHoursPerWeek: 40,
    minStaffPerShift: 2,
    maxStaffPerShift: 8
  },
  '2024-01-01',
  '2024-01-07'
);
```

---

## 🔒 **Security Considerations**

### **1. Environment Variables**
```bash
# Never commit .env files
echo ".env" >> .gitignore
echo "backend/.env" >> .gitignore
```

### **2. API Key Security**
- **Rotate keys regularly**
- **Use environment variables**
- **Monitor usage and costs**
- **Set rate limits**

### **3. Database Security**
- **Use strong passwords**
- **Enable network access controls**
- **Regular backups**
- **Monitor access logs**

### **4. CORS Configuration**
```javascript
// Only allow your frontend domain
CORS_ORIGIN=http://localhost:3000
```

---

## 📊 **Performance Optimization**

### **1. Database Indexes**
```javascript
// Already configured in models
staffSchema.index({ email: 1 });
staffSchema.index({ role: 1 });
scheduleSchema.index({ weekStart: 1, weekEnd: 1 });
```

### **2. API Rate Limiting**
```javascript
// Configured in server.js
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

### **3. OpenAI Token Management**
```javascript
// Configure max tokens to control costs
OPENAI_MAX_TOKENS=2000
```

---

## 🚀 **Deployment**

### **1. Production Environment Variables**
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://prod_user:prod_pass@cluster.mongodb.net/fb_scheduler
OPENAI_API_KEY=sk-prod-key-here
JWT_SECRET=super-secure-jwt-secret
CORS_ORIGIN=https://yourdomain.com
```

### **2. Build Commands**
```bash
# Backend
cd backend
npm run build

# Frontend
npm run build
```

### **3. Deployment Platforms**
- **Heroku**: Easy deployment with add-ons
- **Vercel**: Great for frontend
- **Railway**: Full-stack deployment
- **AWS/GCP**: Enterprise solutions

---

## 🔍 **Monitoring & Debugging**

### **1. Logging**
```javascript
// Backend logs
console.log('✅ Connected to MongoDB');
console.log('🚀 Server running on port 5000');
console.error('❌ MongoDB connection error:', err);
```

### **2. Health Checks**
```bash
# Backend health
curl http://localhost:5000/api/health

# Database connection
# Check server logs for MongoDB connection status
```

### **3. OpenAI Usage Monitoring**
```javascript
// Monitor API usage
const usageStats = await aiService.getUsageStats();
console.log('AI Usage:', usageStats);
```

---

## 💰 **Cost Management**

### **1. OpenAI Costs**
- **GPT-4**: ~$0.03 per 1K tokens
- **GPT-3.5-turbo**: ~$0.002 per 1K tokens
- **Set spending limits**: https://platform.openai.com/usage

### **2. MongoDB Costs**
- **Atlas Free Tier**: 512MB storage
- **Paid Plans**: $9/month for 2GB
- **Monitor usage**: Cloud dashboard

### **3. Cost Optimization**
```javascript
// Use GPT-3.5-turbo for development
OPENAI_MODEL=gpt-3.5-turbo

// Limit token usage
OPENAI_MAX_TOKENS=1000

// Implement caching for repeated requests
```

---

## 🎯 **Best Practices**

### **1. Error Handling**
```javascript
try {
  const result = await aiService.generateSchedule(data);
} catch (error) {
  console.error('AI Error:', error);
  // Show user-friendly error message
}
```

### **2. Loading States**
```javascript
const [isProcessing, setIsProcessing] = useState(false);

const generateSchedule = async () => {
  setIsProcessing(true);
  try {
    const result = await aiService.generateSchedule(data);
  } finally {
    setIsProcessing(false);
  }
};
```

### **3. Data Validation**
```javascript
// Validate input before sending to AI
if (!staffIds || staffIds.length === 0) {
  throw new Error('Staff IDs are required');
}
```

---

## 🆘 **Troubleshooting**

### **Common Issues**

#### **1. MongoDB Connection Failed**
```bash
# Check if MongoDB is running
mongod --version

# Check connection string
echo $MONGODB_URI
```

#### **2. OpenAI API Key Invalid**
```bash
# Test API key
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

#### **3. CORS Errors**
```javascript
// Check CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
```

#### **4. Rate Limiting**
```javascript
// Increase rate limits for development
RATE_LIMIT_MAX_REQUESTS=1000
```

---

## 📚 **Additional Resources**

### **Documentation**
- **MongoDB Atlas**: https://docs.atlas.mongodb.com/
- **OpenAI API**: https://platform.openai.com/docs/
- **Express.js**: https://expressjs.com/
- **Mongoose**: https://mongoosejs.com/

### **Tools**
- **MongoDB Compass**: GUI for database management
- **Postman**: API testing
- **OpenAI Playground**: Test prompts

### **Support**
- **GitHub Issues**: Report bugs
- **Stack Overflow**: Community help
- **OpenAI Support**: API issues

---

## ✅ **Checklist**

- [ ] **MongoDB Atlas account created**
- [ ] **OpenAI API key obtained**
- [ ] **Backend dependencies installed**
- [ ] **Environment variables configured**
- [ ] **Database models created**
- [ ] **API routes implemented**
- [ ] **Frontend integration completed**
- [ ] **Security measures implemented**
- [ ] **Testing completed**
- [ ] **Deployment ready**

---

**🎉 Congratulations! Your F&B Manager is now fully integrated with MongoDB and ChatGPT API!** 