
from django.db.models import Count, OuterRef, Subquery

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Registration
from .serializers import (
    RegistrationSerializer,
    RegisterCourseInputSerializer,
    UpdateRegistrationStatusInputSerializer,
)

from .services import (
    register_student,
    change_registration_status,
    CourseNotFound,
    RegistrationNotFound,
    AlreadyRegistered,
    CourseFull,
    PermissionDenied,
    RegistrationError,
)


def add_registration_number(queryset):
    registration_positions = (
        Registration.objects
        .filter(
            course_id=OuterRef('course_id'),
            id__lte=OuterRef('id')
        )
        .order_by()
        .values('course_id')
        .annotate(position=Count('id'))
        .values('position')[:1]
    )

    return queryset.annotate(
        registration_number=Subquery(registration_positions)
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def register_course(request):

    input_serializer = RegisterCourseInputSerializer(
        data=request.data
    )

    if not input_serializer.is_valid():
        return Response(
            {'errors': input_serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    course_id = input_serializer.validated_data['course']

    try:
        registration = register_student(request.user, course_id)

    except CourseNotFound as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_404_NOT_FOUND
        )

    except (AlreadyRegistered, CourseFull) as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )

    return Response(
        RegistrationSerializer(registration).data,
        status=status.HTTP_201_CREATED
    )


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_registration_status(request, registration_id):

    input_serializer = UpdateRegistrationStatusInputSerializer(
        data=request.data
    )

    if not input_serializer.is_valid():
        return Response(
            {'errors': input_serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    new_status = input_serializer.validated_data['status']

    try:
        registration = change_registration_status(
            request.user,
            registration_id,
            new_status
        )

    except RegistrationNotFound as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_404_NOT_FOUND
        )

    except PermissionDenied as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_403_FORBIDDEN
        )

    except CourseFull as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )

    except RegistrationError as error:
        return Response(
            {'error': str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )

    return Response(RegistrationSerializer(registration).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_registrations(request):

    registrations = Registration.objects.filter(
        user=request.user
    ).select_related('user', 'course')

    registrations = add_registration_number(registrations)

    return Response(
        RegistrationSerializer(registrations, many=True).data
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_registrations(request):

    if not request.user.is_admin:
        return Response(
            {'error': 'Admins only'},
            status=status.HTTP_403_FORBIDDEN
        )

    registrations = Registration.objects.filter(
        course__created_by=request.user
    ).select_related('user', 'course')

    registrations = add_registration_number(registrations)

    return Response(
        RegistrationSerializer(registrations, many=True).data
    )
