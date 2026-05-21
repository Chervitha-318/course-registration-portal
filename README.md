Course Registration Portal:

A full-stack Course Registration Portal built using Next.js and Django REST Framework.

Features:

- JWT Authentication
- Student & Admin Roles
- Course Creation & Management
- Instructor-only Edit/Delete Access
- Student Course Registration
- Registration Approval/Rejection
- Instructor Dashboard
- Capacity Management
- Protected Routes
- Responsive UI



Tech Stack

Frontend
- Next.js
- TypeScript
- Tailwind CSS

Backend
- Django
- Django REST Framework
- Simple JWT

Database
- SQLite


Setup Instructions

Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Author

Chervitha
25B0989