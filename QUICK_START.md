# Ducati Academy - Quick Start Guide

## Project Structure

```
DucatiProject/
├── django_backend/          # Django REST API
│   ├── config/              # Django settings
│   ├── users/               # User management app
│   ├── dashboard/           # Dashboard app
│   ├── manage.py
│   └── requirements.txt
├── react_frontend/          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── store/           # State management
│   │   └── App.js
│   └── package.json
└── venv/                    # Python virtual environment
```

## Setup Instructions

### Step 1: Backend Setup

```powershell
# Navigate to django_backend
cd DucatiProject\django_backend

# Activate virtual environment
..\venv\Scripts\Activate.ps1

# Install dependencies (if not already done)
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Create superuser (optional, for admin panel)
python manage.py createsuperuser

# Start Django server
python manage.py runserver
```

Backend will run on: **http://localhost:8000**

### Step 2: Frontend Setup

Open a new terminal:

```powershell
# Navigate to react_frontend
cd DucatiProject\react_frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend will run on: **http://localhost:3000**

## What You'll See

### Home Page (No Login Required)
- Hero section with call-to-action
- Features showcase (6 cards)
- Statistics section
- Testimonials
- Footer with links

### Login/Signup Pages
- Email and password authentication
- Form validation
- Error handling

### Dashboard (Login Required)
- User profile with name
- Score ring animation showing points
- Level badge
- Progress chart
- Tab toggle (Latest/Sections/Progress)

## Testing the Application

1. **Go to home page**: http://localhost:3000
2. **Click "GET STARTED"** or **"SIGN UP"**
3. **Create account** with:
   - Full Name: Your Name
   - Email: test@example.com
   - Password: TestPassword123
4. **Click "CREATE ACCOUNT"**
5. **Login** with your credentials
6. **View dashboard** with your profile and progress

## API Endpoints

### Authentication
- `POST /api/token/` - Get JWT tokens
- `POST /api/token/refresh/` - Refresh token

### Users
- `POST /api/users/signup/register/` - Register new user
- `GET /api/users/profile/me/` - Get current user profile
- `GET /api/users/profile/leaderboard/` - Get leaderboard
- `POST /api/users/profile/add_points/` - Add points
- `GET /api/users/activities/` - Get user activities
- `GET /api/users/faq/` - Get FAQ

### Dashboard
- `GET /api/dashboard/sections/` - Get training sections
- `GET /api/dashboard/situations/` - Get situations
- `GET /api/dashboard/simulations/` - Get simulations
- `GET /api/dashboard/progress/my_progress/` - Get user progress

## Admin Panel

Access Django admin at: **http://localhost:8000/admin**

Login with superuser credentials to manage:
- Users and profiles
- Training sections
- Situations
- Simulations
- FAQ

## Troubleshooting

### Port Already in Use

**Django on different port:**
```powershell
python manage.py runserver 8001
```

**React on different port:**
```powershell
$env:PORT=3001; npm start
```

### CORS Issues

Make sure both servers are running. CORS is configured in Django settings for localhost:3000.

### Database Issues

Reset database:
```powershell
python manage.py migrate zero
python manage.py migrate
```

### Dependencies Not Installing

Update pip:
```powershell
python -m pip install --upgrade pip
```

## Features Implemented

✅ Home page with hero section
✅ User authentication (signup/login)
✅ User profiles with points and levels
✅ Dashboard with animations
✅ Score ring with progress animation
✅ Progress chart with canvas
✅ Responsive design
✅ Dark theme
✅ Admin panel
✅ Leaderboard system
✅ Activity tracking

## Next Steps

1. Customize the home page content
2. Add more training sections in admin
3. Implement real VR simulations
4. Add email verification
5. Deploy to production

## Support

For issues or questions, check the Django and React documentation:
- Django: https://docs.djangoproject.com/
- React: https://react.dev/
- Django REST Framework: https://www.django-rest-framework.org/
