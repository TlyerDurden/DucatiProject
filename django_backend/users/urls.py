from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserProfileViewSet, ActivityViewSet, FAQViewSet, SignupView

router = DefaultRouter()
router.register(r"profile", UserProfileViewSet, basename="profile")
router.register(r"activities", ActivityViewSet, basename="activities")
router.register(r"faq", FAQViewSet, basename="faq")
router.register(r"signup", SignupView, basename="signup")

urlpatterns = [
    path("", include(router.urls)),
]
