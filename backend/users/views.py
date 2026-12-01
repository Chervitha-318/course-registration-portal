from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .serializers import (
    UserSerializer,
    MyTokenObtainPairSerializer,
)
from .throttles import (
    SignupRateThrottle,
    LoginRateThrottle,
    RefreshRateThrottle,
)


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
    throttle_classes = [LoginRateThrottle]


class MyTokenRefreshView(TokenRefreshView):
    throttle_classes = [RefreshRateThrottle]


@api_view(['POST'])
@throttle_classes([SignupRateThrottle])
def signup(request):
    serializer = UserSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )
