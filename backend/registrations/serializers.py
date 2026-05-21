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

    registration_number = serializers.SerializerMethodField()

    class Meta:

        model = Registration

        fields = '__all__'

    def get_registration_number(self, obj):

        registrations = Registration.objects.filter(
            course=obj.course
        ).order_by('id')

        for index, registration in enumerate(
            registrations,
            start=1
        ):

            if registration.id == obj.id:

                return index