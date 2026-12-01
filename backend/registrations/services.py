
from django.db import IntegrityError, transaction

from courses.models import Course
from .models import Registration


class RegistrationError(Exception):
    """Base exception for registration-related errors."""


class CourseNotFound(RegistrationError):
    pass


class RegistrationNotFound(RegistrationError):
    pass


class AlreadyRegistered(RegistrationError):
    pass


class CourseFull(RegistrationError):
    pass


class PermissionDenied(RegistrationError):
    pass


def register_student(user, course_id):

    try:
        with transaction.atomic():

            course = Course.objects.select_for_update().get(id=course_id)

            # Check whether the student has already registered.
            if Registration.objects.filter(
                user=user,
                course=course
            ).exists():
                raise AlreadyRegistered("Already registered.")

            # Count accepted registrations.
            accepted_count = Registration.objects.filter(
                course=course,
                status='accepted'
            ).count()

            if accepted_count >= course.capacity:
                raise CourseFull("Course is full.")

            registration = Registration.objects.create(
                user=user,
                course=course
            )

            return registration

    except Course.DoesNotExist:
        raise CourseNotFound("Course not found.")

    except IntegrityError:
        raise AlreadyRegistered("Already registered.")


def change_registration_status(user, registration_id, new_status):

    if new_status not in ('accepted', 'rejected'):
        raise RegistrationError(
            "Status must be accepted or rejected."
        )

    try:
        with transaction.atomic():

            # First find the course associated with this registration.
            registration_ref = Registration.objects.only(
                'course_id'
            ).get(id=registration_id)

            # Lock the course before checking its capacity.
            course = Course.objects.select_for_update().get(
                id=registration_ref.course_id
            )

            # Lock the registration being modified.
            registration = Registration.objects.select_for_update().get(
                id=registration_id
            )

            if not user.is_admin:
                raise PermissionDenied("Only admins can update registrations.")

            if course.created_by_id != user.id:
                raise PermissionDenied(
                    "Only the course instructor can manage registrations."
                )

            # Check capacity before accepting a pending registration.
            if (
                new_status == 'accepted'
                and registration.status != 'accepted'
            ):

                accepted_count = Registration.objects.filter(
                    course=course,
                    status='accepted'
                ).count()

                if accepted_count >= course.capacity:
                    raise CourseFull(
                        "Course is full; registration cannot be accepted."
                    )

            registration.status = new_status
            registration.save(update_fields=['status'])

            return registration

    except Registration.DoesNotExist:
        raise RegistrationNotFound("Registration not found.")

    except Course.DoesNotExist:
        raise RegistrationNotFound("Registration not found.")
