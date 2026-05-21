from rest_framework import serializers

from .models import Course


class CourseSerializer(serializers.ModelSerializer):

    created_by_username = serializers.CharField(
        source='created_by.username',
        read_only=True
    )

    class Meta:

        model = Course

        fields = '__all__'
