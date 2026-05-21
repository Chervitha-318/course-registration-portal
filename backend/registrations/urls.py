from django.urls import path

from .views import (
    register_course,
    update_registration_status,
    my_registrations,
    all_registrations
)

urlpatterns = [

    path('', register_course),

    path(
        '<int:registration_id>/',
        update_registration_status
    ),

    path(
        'my-registrations/',
        my_registrations
    ),
    
    path(
        'all/',
        all_registrations
    ),
]