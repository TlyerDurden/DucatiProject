from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    TrainingSectionViewSet,
    SituationViewSet,
    SimulationViewSet,
    UserProgressViewSet,
)

router = DefaultRouter()
router.register(r"sections", TrainingSectionViewSet, basename="sections")
router.register(r"situations", SituationViewSet, basename="situations")
router.register(r"simulations", SimulationViewSet, basename="simulations")
router.register(r"progress", UserProgressViewSet, basename="progress")

urlpatterns = [
    path("", include(router.urls)),
]
