from rest_framework import serializers
from .models import Course


class CourseSerializer(serializers.ModelSerializer):
    created_by_username = serializers.CharField(
        source='created_by.username', read_only=True
    )

    class Meta:
        model = Course
        fields = '__all__'
        read_only_fields = ('created_by', 'instructor')

    def validate_capacity(self, value):
        if value < 1:
            raise serializers.ValidationError('Capacity must be at least 1.')
        return value
