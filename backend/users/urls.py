from django.urls import path

from .views import (
    signup,
    MyTokenObtainPairView
)

from rest_framework_simplejwt.views import (
    TokenRefreshView,
)

urlpatterns = [

    path(
        'signup/',
        signup
    ),

    path(
        'login/',
        MyTokenObtainPairView.as_view()
    ),

    path(
        'refresh/',
        TokenRefreshView.as_view()
    ),
]