from rest_framework.decorators import (
    api_view,
    permission_classes
)

from rest_framework.permissions import (
    IsAuthenticated
)

from rest_framework.response import Response

from rest_framework import status

from .models import Course
from .serializers import CourseSerializer


@api_view(['GET'])
def get_courses(request):

    courses = Course.objects.all()

    serializer = CourseSerializer(
        courses,
        many=True
    )

    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_course(request):

    if not request.user.is_admin:

        return Response(
            {
                "error":
                "Only admins can create courses"
            },
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = CourseSerializer(
        data=request.data
    )

    if serializer.is_valid():

        serializer.save(
            created_by=request.user,
            instructor=request.user.username
        )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_course(request, course_id):

    if not request.user.is_admin:

        return Response(
            {"error": "Admins only"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:

        course = Course.objects.get(
            id=course_id
        )

    except Course.DoesNotExist:

        return Response(
            {"error": "Course not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if course.created_by != request.user:

        return Response(
            {
                "error":
                "Only course instructor can delete"
            },
            status=status.HTTP_403_FORBIDDEN
        )

    course.delete()

    return Response(
        {"message": "Course deleted"}
    )


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def edit_course(request, course_id):

    if not request.user.is_admin:

        return Response(
            {"error": "Admins only"},
            status=status.HTTP_403_FORBIDDEN
        )

    try:

        course = Course.objects.get(
            id=course_id
        )

    except Course.DoesNotExist:

        return Response(
            {"error": "Course not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if course.created_by != request.user:

        return Response(
            {
                "error":
                "Only course instructor can edit"
            },
            status=status.HTTP_403_FORBIDDEN
        )

    serializer = CourseSerializer(
        course,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            serializer.data
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )