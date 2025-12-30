# Optimistic Feline

A full-stack application with Django REST Framework backend and React frontend.

## Features

- **Backend**: Django 6.0 with Django REST Framework
- **Frontend**: React with Redux Toolkit and React Router
- **Authentication**: Email-based authentication with custom user model
- **API Documentation**: Interactive API docs with Swagger UI and ReDoc
- **Docker**: Full Docker setup with docker-compose

## Project Structure

```
optimistic_feline/
├── user/                    # Django user app
│   ├── models/             # Custom user model
│   ├── serializers/        # DRF serializers
│   ├── views/              # API views
│   ├── admin/              # Admin configuration
│   └── managers/           # Custom user manager
├── frontend/               # React app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── features/      # Redux slices
│   │   ├── store/         # Redux store
│   │   └── services/      # API services
└── docker-compose.yml     # Docker configuration
```

## Setup

### Using Docker (Recommended)

1. Build and start the containers:
```bash
docker-compose up --build
```

2. Access the applications:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs (Swagger): http://localhost:8000/api/docs/
- API Docs (ReDoc): http://localhost:8000/api/redoc/
- Admin Panel: http://localhost:8000/admin/

### Local Development

#### Backend

1. Create virtual environment:
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Create superuser:
```bash
python manage.py createsuperuser
```

5. Run development server:
```bash
python manage.py runserver
```

#### Frontend

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login
- `POST /api/auth/logout/` - Logout (requires authentication)
- `GET /api/auth/me/` - Get current user (requires authentication)

### Documentation
- `/api/docs/` - Swagger UI
- `/api/redoc/` - ReDoc
- `/api/schema/` - OpenAPI schema

## Technologies

### Backend
- Django 6.0
- Django REST Framework 3.16
- drf-spectacular (API documentation)
- django-cors-headers

### Frontend
- React 18
- Redux Toolkit
- React Router 6
- Axios

### DevOps
- Docker
- Docker Compose
- PostgreSQL 15
