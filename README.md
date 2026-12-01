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

The project is organized into separate frontend and backend applications.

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

Follow these instructions to run the project locally.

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

The backend will be available at:

```text
http://127.0.0.1:8000/
```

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

The frontend will be available at:

```text
http://localhost:3000/
```

Open this URL in your browser to access the application.

---

## Admin Account Setup

The application uses a custom `is_admin` field in its Django user model to identify administrators.

**Important:** Django's built-in `is_superuser` and the application's custom `is_admin` fields are separate. Creating a Django superuser does not automatically set `is_admin=True` in the current implementation.

### 1. Create a Django superuser

Navigate to the backend directory and run:

```bash
python manage.py createsuperuser
```

Enter the required username, email, and password.

### 2. Enable administrator access

Open the Django shell:

```bash
python manage.py shell
```

Run the following commands:

```python
from django.contrib.auth import get_user_model

User = get_user_model()

user = User.objects.get(username="your_username")

user.is_admin = True
user.save()

exit()
```

Replace `your_username` with the username of the superuser you created.

### 3. Log in as administrator

1. Open the frontend.
2. Navigate to the login page.
3. Enter your administrator credentials.
4. Log out and log in again if you were already logged in before changing the admin flag.
5. Access the admin dashboard.

The refreshed JWT token contains the `is_admin` claim used by the frontend.

---

## Authentication

The application uses JSON Web Tokens (JWT) for authentication.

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
class MyTokenObtainPairSerializer(
    TokenObtainPairSerializer
):

    @classmethod
    def get_token(cls, user):

        token = super().get_token(user)

        token['username'] = user.username
        token['is_admin'] = user.is_admin

        return token
```

---

## Running the Application

To use the application, both servers must be running simultaneously.

| Component | Local URL                                      |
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

Navigate to the backend directory:

```bash
python manage.py check
```

Run the Django test suite:

```bash
python manage.py test
```

### Frontend Checks

Navigate to the frontend directory:

```bash
npm run lint
```

Check the production build:

```bash
npm run build
```

These commands help identify code-quality issues and production build errors.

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
- Automated testing for frontend components.
- Deployment to a production hosting platform.

---

## Author

**Chervitha**

Course Registration Portal — Full-Stack Web Development Project
