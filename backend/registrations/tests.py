from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient

from courses.models import Course
from .models import Registration

User = get_user_model()


class RegistrationWorkflowTests(TestCase):
    def setUp(self):
        self.admin = User.objects.create_user(
            username='instructor', password='StrongPass123!', is_admin=True
        )
        self.student_one = User.objects.create_user(
            username='student-one', password='StrongPass123!'
        )
        self.student_two = User.objects.create_user(
            username='student-two', password='StrongPass123!'
        )
        self.course = Course.objects.create(
            title='Algorithms',
            description='Algorithms course',
            schedule='Mon 10:00',
            capacity=1,
            created_by=self.admin,
            instructor=self.admin.username,
        )
        self.client = APIClient()

    def test_student_can_register_once(self):
        self.client.force_authenticate(self.student_one)
        first = self.client.post(
            '/registrations/', {'course': self.course.id}, format='json'
        )
        second = self.client.post(
            '/registrations/', {'course': self.course.id}, format='json'
        )

        self.assertEqual(first.status_code, 201)
        self.assertEqual(second.status_code, 400)
        self.assertEqual(Registration.objects.count(), 1)

    def test_instructor_cannot_accept_beyond_capacity(self):
        first = Registration.objects.create(
            user=self.student_one, course=self.course
        )
        second = Registration.objects.create(
            user=self.student_two, course=self.course
        )
        self.client.force_authenticate(self.admin)

        accepted = self.client.patch(
            f'/registrations/{first.id}/',
            {'status': 'accepted'}, format='json'
        )
        rejected_by_capacity = self.client.patch(
            f'/registrations/{second.id}/',
            {'status': 'accepted'}, format='json'
        )

        self.assertEqual(accepted.status_code, 200)
        self.assertEqual(rejected_by_capacity.status_code, 400)
        self.assertEqual(
            Registration.objects.filter(
                course=self.course, status='accepted'
            ).count(),
            1,
        )

    def test_non_instructor_cannot_manage_course_registrations(self):
        registration = Registration.objects.create(
            user=self.student_one, course=self.course
        )
        another_admin = User.objects.create_user(
            username='other-admin', password='StrongPass123!', is_admin=True
        )
        self.client.force_authenticate(another_admin)

        response = self.client.patch(
            f'/registrations/{registration.id}/',
            {'status': 'accepted'}, format='json'
        )

        self.assertEqual(response.status_code, 403)
        registration.refresh_from_db()
        self.assertEqual(registration.status, 'pending')


    def test_student_cannot_register_when_course_is_full(self):
        Registration.objects.create(
            user=self.student_one,
            course=self.course,
            status='accepted'
        )

        self.client.force_authenticate(self.student_two)

        response = self.client.post(
            '/registrations/',
            {'course': self.course.id},
            format='json'
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            Registration.objects.filter(course=self.course).count(),
            1
        )

    def test_non_admin_cannot_update_registration_status(self):
        registration = Registration.objects.create(
            user=self.student_two,
            course=self.course
        )

        self.client.force_authenticate(self.student_one)

        response = self.client.patch(
            f'/registrations/{registration.id}/',
            {'status': 'accepted'},
            format='json'
        )

        self.assertEqual(response.status_code, 403)

        registration.refresh_from_db()
        self.assertEqual(registration.status, 'pending')

    def test_registration_for_nonexistent_course_fails(self):
        self.client.force_authenticate(self.student_one)

        response = self.client.post(
            '/registrations/',
            {'course': 999999},
            format='json'
        )

        self.assertEqual(response.status_code, 404)
        self.assertEqual(Registration.objects.count(), 0)

    
    def test_registration_rejects_missing_course(self):
        self.client.force_authenticate(self.student_one)

        response = self.client.post(
            '/registrations/',
            {},
            format='json'
        )

        self.assertEqual(response.status_code, 400)

    def test_registration_rejects_invalid_course_id(self):
        self.client.force_authenticate(self.student_one)

        response = self.client.post(
            '/registrations/',
            {'course': 'abc'},
            format='json'
        )

        self.assertEqual(response.status_code, 400)

    def test_status_update_rejects_invalid_status(self):
        registration = Registration.objects.create(
            user=self.student_one,
            course=self.course
        )

        self.client.force_authenticate(self.admin)

        response = self.client.patch(
            f'/registrations/{registration.id}/',
            {'status': 'pending'},
            format='json'
        )

        self.assertEqual(response.status_code, 400)

        registration.refresh_from_db()
        self.assertEqual(registration.status, 'pending')

    def test_status_update_rejects_missing_status(self):
        registration = Registration.objects.create(
            user=self.student_one,
            course=self.course
        )

        self.client.force_authenticate(self.admin)

        response = self.client.patch(
            f'/registrations/{registration.id}/',
            {},
            format='json'
        )

        self.assertEqual(response.status_code, 400)

