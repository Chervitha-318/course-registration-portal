# Course Registration Portal

A full-stack web application that allows students to browse available courses, register for courses, and manage their registrations. Administrators can manage courses and monitor student registrations through an admin dashboard.

Built using **Next.js, React, TypeScript, Django, and Django REST Framework**.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Admin Account Setup](#admin-account-setup)
- [Authentication](#authentication)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

The Course Registration Portal provides a centralized platform for managing course registrations.

It has two main types of users:

**Students**

- View available courses.
- Browse course information.
- Register for courses.
- View their registered courses.

**Administrators**

- Access the admin dashboard.
- Create and manage courses.
- View student registrations.
- Monitor course registration information.

The application uses a Django REST API as its backend and a Next.js frontend to provide an interactive user interface.

---

## Features

### Student Features

- User registration and login.
- Secure authentication using JWT.
- Browse available courses.
- View course details.
- Register for courses.
- View personal registration history.

### Admin Features

- Admin authentication.
- Admin dashboard.
- Create new courses.
- Manage course information.
- View student registrations.
- Monitor registrations across courses.

### Backend Features

- RESTful API architecture.
- Custom Django user model.
- JWT-based authentication.
- Role-based access control.
- Backend validation.
- Database-backed course and registration management.

---

## Tech Stack

| Technology            | Purpose                       |
| --------------------- | ----------------------------- |
| Next.js               | Frontend framework            |
| React                 | User interface                |
| TypeScript            | Frontend programming language |
| Tailwind CSS          | Styling                       |
| Python                | Backend programming language  |
| Django                | Backend framework             |
| Django REST Framework | REST API development          |
| Simple JWT            | Token-based authentication    |
| SQLite                | Development database          |
| Git & GitHub          | Version control               |

---

## Project Structure

```text
course-registration-portal/
│
├── backend/
│   ├── manage.py
│   ├── users/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   └── ...
│   │
│   ├── courses/
│   │   ├── models.py
│   │   └── ...
│   │
│   ├── registrations/
│   │   └── ...
│   │
│   └── ...
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── login/
│   │   ├── admin/
│   │   ├── create-course/
│   │   └── my-registrations/
│   │
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Python 3.10 or later
- Node.js and npm
- Git

Check your installations:

```bash
python --version
node --version
npm --version
```

---

## Backend Setup

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the virtual environment

**Linux / macOS**

```bash
source venv/bin/activate
```

**Windows**

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Apply database migrations

```bash
python manage.py migrate
```

### 6. Start the Django development server

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

Keep this terminal running.

---

## Frontend Setup

Open a new terminal.

### 1. Navigate to the frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Frontend URL:

`http://localhost:3000/`

---

## Admin Account Setup

The project uses a custom Django User model with an `is_admin` field to distinguish administrators from regular users.

The custom User model automatically sets `is_admin=True` whenever a superuser is saved.

### 1. Create an admin account

Navigate to the backend directory and run:

```bash
python manage.py createsuperuser
```

Enter the required username, email, and password.

### 2. Automatic admin permission

The custom User model overrides the `save()` method:

```python
class User(AbstractUser):
    is_admin = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if self.is_superuser:
            self.is_admin = True

        super().save(*args, **kwargs)
```

This ensures:

- Django superusers automatically receive `is_admin=True`.
- Regular users retain `is_admin=False` by default.
- No manual database or Django shell modification is required when creating a superuser.

### 3. Log in as administrator

1. Start the frontend and backend servers.
2. Open the login page.
3. Log in using the superuser credentials.
4. Access the admin dashboard and administrator features.

---

## Authentication

The application uses JSON Web Tokens (JWT) for authentication through Django REST Framework Simple JWT.

The authentication flow is:

1. A user enters their login credentials.
2. The frontend sends the credentials to the Django backend.
3. Django validates the credentials.
4. The backend returns JWT access and refresh tokens.
5. The frontend uses the access token for authenticated API requests.
6. The backend validates the token before processing protected requests.

Administrator information is included in the JWT payload through the custom token serializer.

Example:

```python
class MyTokenObtainPairSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        token['username'] = user.username
        token['is_admin'] = user.is_admin

        return token
```

---

## Running the Application

Both servers must be running simultaneously.

| Component | URL                                            |
| --------- | ---------------------------------------------- |
| Frontend  | [http://localhost:3000](http://localhost:3000) |
| Backend   | [http://127.0.0.1:8000](http://127.0.0.1:8000) |

### Main Pages

| Page             | URL                 |
| ---------------- | ------------------- |
| Course Listing   | `/`                 |
| Login            | `/login`            |
| Create Course    | `/create-course`    |
| Admin Dashboard  | `/admin`            |
| My Registrations | `/my-registrations` |

Some pages require authentication and administrator privileges.

---

## Testing

### Backend Tests

Run the Django system check:

```bash
python manage.py check
```

Run the backend test suite:

```bash
python manage.py test
```

### Frontend Checks

Run ESLint:

```bash
npm run lint
```

Check the production build:

```bash
npm run build
```

---

## Future Improvements

Potential improvements include:

- Email verification and password reset.
- Improved admin and student role management.
- Course search and filtering.
- Registration deadlines.
- Waitlists for full courses.
- Improved dashboard analytics.
- PostgreSQL deployment.
- Automated frontend component testing.
- Production deployment.

---

## Author

**Chervitha**

Course Registration Portal — Full-Stack Web Development Project.
