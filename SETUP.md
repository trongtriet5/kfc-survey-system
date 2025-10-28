# Survey System - Quick Setup Guide

## Prerequisites
- Node.js 18 or higher
- MongoDB installed and running
- An email account (for sending survey invitations)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Copy the example environment file:
```bash
cp env.example .env
```

Edit `.env` and configure:
- MongoDB connection string
- JWT secret key
- Email settings (Gmail SMTP example):
  - EMAIL_HOST=smtp.gmail.com
  - EMAIL_PORT=587
  - EMAIL_USER=your-email@gmail.com
  - EMAIL_PASS=your-app-password

**For Gmail users**: You need to generate an App Password:
1. Go to Google Account settings
2. Security → 2-Step Verification (must be enabled)
3. App passwords → Generate new app password
4. Use this password in EMAIL_PASS

### 3. Start MongoDB
Make sure MongoDB is running:
```bash
# On Windows
mongod

# On Mac/Linux
sudo systemctl start mongod
# or
mongod
```

### 4. Start the Application

Open two terminal windows:

**Terminal 1 - Backend Server:**
```bash
npm run server:dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 5. Access the Application
- Admin Panel: http://localhost:3000/admin/login
- Frontend: http://localhost:3000

### 6. Create Your First Admin Account
1. Go to http://localhost:3000/admin/register
2. Fill in your details (name, email, password)
3. Click "Register"
4. You'll be automatically logged in

## Usage Workflow

### Creating and Sending Surveys

1. **Create Users**:
   - Go to Users page
   - Click "Add User"
   - Enter name and email
   - Save

2. **Create Survey**:
   - Go to Surveys page
   - Click "Add Survey"
   - Enter title and description
   - Add questions (text, textarea, radio, checkbox, select, rating)
   - Set status (draft → active → closed)
   - Save

3. **Send Survey to Users**:
   - Go to Users page
   - Click "Send Survey" button next to a user
   - Select a survey from the dropdown
   - Click "Send"
   - The user will receive an email with a unique token

4. **User Takes Survey**:
   - User clicks the link in email
   - Token is validated automatically
   - User fills out the survey
   - Submits response
   - Token is marked as used (one-time use)

5. **View Responses**:
   - Responses are stored in the database
   - Available via API: GET /api/responses

## API Endpoints

All admin endpoints require JWT authentication in the Authorization header:
```
Authorization: Bearer <token>
```

### Authentication
- POST /api/auth/register - Register admin
- POST /api/auth/login - Login admin

### Users
- GET /api/users - List all users
- POST /api/users - Create user
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Delete user
- POST /api/users/:id/send-survey - Send survey to user

### Surveys
- GET /api/surveys - List all surveys
- POST /api/surveys - Create survey
- PUT /api/surveys/:id - Update survey
- DELETE /api/surveys/:id - Delete survey

### Templates
- GET /api/templates - List email templates
- POST /api/templates - Create template
- PUT /api/templates/:id - Update template

### Responses
- GET /api/responses - View all responses
- GET /api/responses?surveyId=:id - Filter by survey
- POST /api/responses/submit - Submit response (public, uses token)

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGODB_URI in .env is correct
- Default: mongodb://localhost:27017/survey-system

### Email Not Sending
- Verify email credentials in .env
- Check if 2FA is enabled on Gmail account
- Use App Password, not regular password
- Check email server logs in terminal

### Port Already in Use
- Backend runs on port 5000
- Frontend runs on port 3000
- Change port in .env if needed

### CORS Issues
- Already configured for localhost
- For production, update CORS settings in server/index.js

## Production Deployment

1. Set NODE_ENV=production in .env
2. Build Next.js: `npm run build`
3. Use PM2 or similar for process management
4. Setup MongoDB Atlas for cloud database
5. Configure domain and SSL
6. Update CORS settings for your domain

## Security Notes

- Change JWT_SECRET in production
- Use strong passwords
- Enable HTTPS in production
- Use environment variables, never commit secrets
- Tokens expire after 7 days
- Each survey token is one-time use only

## Support

For issues or questions, please check the README.md or create an issue in the repository.

