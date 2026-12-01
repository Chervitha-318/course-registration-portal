
from rest_framework import serializers
from .models import Registration


class RegistrationSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(
        source='course.title',
        read_only=True
    )

    user_name = serializers.CharField(
        source='user.username',
        read_only=True
    )

    registration_number = serializers.IntegerField(read_only=True)

    class Meta:
        model = Registration
        fields = '__all__'


class RegisterCourseInputSerializer(serializers.Serializer):
    course = serializers.IntegerField(min_value=1)


class UpdateRegistrationStatusInputSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=['accepted', 'rejected']
    )
