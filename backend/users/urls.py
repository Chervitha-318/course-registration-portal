from django.urls import path

from .views import (
    signup,
    MyTokenObtainPairView,
    MyTokenRefreshView,
)

urlpatterns = [
    path('signup/', signup),
    path('login/', MyTokenObtainPairView.as_view()),
    path('refresh/', MyTokenRefreshView.as_view()),
]
