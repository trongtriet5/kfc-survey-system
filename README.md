# Survey System

A modern survey management system built with Next.js and Express.js. This application allows administrators to create surveys, manage users, send email invitations with unique tokens, and collect responses.

## Features

### Admin Features
- **Dashboard**: Overview of users, surveys, responses, and email templates
- **User Management**: Create, edit, and delete users
- **Survey Management**: Create surveys with multiple question types (text, textarea, radio, checkbox, select, rating)
- **Email Template Management**: Create and customize email templates with dynamic variables

### Survey Features
- **Token-based Authentication**: Each user receives a unique token via email
- **Multiple Question Types**: Support for various question formats
- **One-time Use**: Tokens can only be used once
- **Hidden Login**: No visible URL differences - authentication is handled via token

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Backend**: Express.js, Node.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Email**: Nodemailer

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running
- Email account for sending survey invitations

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd survey-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/survey-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Start the development servers:

Terminal 1 - Backend Server:
```bash
npm run server:dev
```

Terminal 2 - Frontend Server:
```bash
npm run dev
```

5. Access the application:
- Admin Panel: http://localhost:3000/admin/login
- Frontend: http://localhost:3000

## Usage

### First Time Setup

1. **Register Admin Account**: 
   - Visit http://localhost:3000/admin/register
   - Fill in your name, email, and password
   - Click "Register" to create your admin account
   - You'll be automatically logged in

   OR register via API:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123","name":"Admin User"}'
```

2. **Login** (if using API registration): Go to http://localhost:3000/admin/login

### Creating and Sending Surveys

1. **Create Users**: Go to Users page and add respondents
2. **Create Survey**: Go to Surveys page, click "Add Survey", add questions
3. **Send Survey**: Go to Users page, select a user, and send the survey
4. **Email Template**: Customize email templates in the Templates page

### Survey Flow

1. Admin creates a survey with questions
2. Admin sends survey to users via email
3. Each user receives an email with a unique token
4. User clicks the link (e.g., `http://localhost:3000/survey?token=xxxxx`)
5. User completes the survey
6. Token is marked as used after submission
7. Admin can view responses in the system

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/:userId/send-survey` - Send survey to user

### Surveys
- `GET /api/surveys` - Get all surveys
- `GET /api/surveys/:id` - Get single survey
- `POST /api/surveys` - Create survey
- `PUT /api/surveys/:id` - Update survey
- `DELETE /api/surveys/:id` - Delete survey

### Templates
- `GET /api/templates` - Get all templates
- `POST /api/templates` - Create template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template

### Responses
- `GET /api/responses` - Get all responses
- `GET /api/responses/:id` - Get single response
- `POST /api/responses/submit` - Submit survey response
- `GET /api/responses/token/:token` - Get response by token

## Email Template Variables

In email templates, you can use the following variables:
- `{{name}}` - User's name
- `{{token}}` - Survey token

## Development

- Backend server runs on http://localhost:5000
- Frontend server runs on http://localhost:3000

## Production Deployment

1. Update environment variables for production
2. Build the Next.js app: `npm run build`
3. Set up PM2 or similar process manager for Node.js
4. Configure reverse proxy (nginx) if needed
5. Set up MongoDB Atlas for production database
6. Use environment-specific JWT secrets

## Quick Start

1. Install dependencies: `npm install`
2. Configure `.env` file (see env.example)
3. Start MongoDB
4. Run `npm run server:dev` in one terminal
5. Run `npm run dev` in another terminal
6. Visit http://localhost:3000/admin/register to create admin account
7. Start creating surveys!

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## License

MIT

