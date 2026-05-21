from rest_framework.decorators import (
    api_view,
    permission_classes
)

from rest_framework.permissions import (
    IsAuthenticated
)

from rest_framework.response import Response

from rest_framework import status

from .models import Registration
from .serializers import RegistrationSerializer

from courses.models import Course


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def register_course(request):

    course_id = request.data.get('course')

    try:

        course = Course.objects.get(
            id=course_id
        )

    except Course.DoesNotExist:

        return Response(
            {"error": "Course not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    existing_registration = Registration.objects.filter(
        user=request.user,
        course=course
    ).first()

    if existing_registration:

        return Response(
            {"error": "Already registered"},
            status=status.HTTP_400_BAD_REQUEST
        )

    accepted_registrations = Registration.objects.filter(
        course=course,
        status='accepted'
    ).count()

    if accepted_registrations >= course.capacity:

        return Response(
            {"error": "Course is full"},
            status=status.HTTP_400_BAD_REQUEST
        )

    registration = Registration.objects.create(
        user=request.user,
        course=course
    )

    serializer = RegistrationSerializer(
        registration
    )

    return Response(serializer.data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_registration_status(
    request,
    registration_id
):

    if not request.user.is_admin:

        return Response(
            {
                "error":
                "Only admins can update registrations"
            },
            status=status.HTTP_403_FORBIDDEN
        )

    try:

        registration = Registration.objects.get(
            id=registration_id
        )

    except Registration.DoesNotExist:

        return Response(
            {"error": "Registration not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if registration.course.created_by != request.user:

        return Response(
            {
                "error":
                "Only instructor can manage registrations"
            },
            status=status.HTTP_403_FORBIDDEN
        )

    new_status = request.data.get('status')

    if new_status not in [
        'accepted',
        'rejected'
    ]:

        return Response(
            {"error": "Invalid status"},
            status=status.HTTP_400_BAD_REQUEST
        )

    registration.status = new_status

    registration.save()

    serializer = RegistrationSerializer(
        registration
    )

    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_registrations(request):

    registrations = Registration.objects.filter(
        user=request.user
    )

    serializer = RegistrationSerializer(
        registrations,
        many=True
    )

    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])

def all_registrations(request):

    if not request.user.is_admin:

        return Response(
            {"error": "Admins only"},
            status=status.HTTP_403_FORBIDDEN
        )

    registrations = Registration.objects.filter(
        course__created_by=request.user
    )

    serializer = RegistrationSerializer(
        registrations,
        many=True
    )

    return Response(serializer.data)


