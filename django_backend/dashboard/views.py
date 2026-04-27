from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from users.models import UserProfile
from .models import TrainingSection, Situation, Simulation, UserProgress
from .serializers import (
    TrainingSectionSerializer,
    SituationSerializer,
    SimulationSerializer,
    UserProgressSerializer,
)


class TrainingSectionViewSet(viewsets.ModelViewSet):
    queryset = TrainingSection.objects.all()
    serializer_class = TrainingSectionSerializer
    permission_classes = [AllowAny]


class SituationViewSet(viewsets.ModelViewSet):
    queryset = Situation.objects.all()
    serializer_class = SituationSerializer
    permission_classes = [AllowAny]


class SimulationViewSet(viewsets.ModelViewSet):
    queryset = Simulation.objects.all()
    serializer_class = SimulationSerializer
    permission_classes = [AllowAny]


class UserProgressViewSet(viewsets.ModelViewSet):
    serializer_class = UserProgressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserProgress.objects.filter(user__user=self.request.user)

    @action(detail=False, methods=["get"])
    def my_progress(self, request):
        user_profile = UserProfile.objects.get(user=request.user)
        progress, _ = UserProgress.objects.get_or_create(user=user_profile)
        serializer = self.get_serializer(progress)
        return Response(serializer.data)

    @action(detail=False, methods=["post"])
    def complete_section(self, request):
        user_profile = UserProfile.objects.get(user=request.user)
        progress, _ = UserProgress.objects.get_or_create(user=user_profile)
        progress.sections_completed += 1
        progress.total_points += 100
        progress.save()
        
        user_profile.points += 100
        user_profile.level = (user_profile.points // 1000) + 1
        user_profile.save()
        
        serializer = self.get_serializer(progress)
        return Response(serializer.data)

    @action(detail=False, methods=["post"])
    def complete_simulation(self, request):
        user_profile = UserProfile.objects.get(user=request.user)
        progress, _ = UserProgress.objects.get_or_create(user=user_profile)
        progress.simulations_completed += 1
        progress.total_points += 250
        progress.save()
        
        user_profile.points += 250
        user_profile.level = (user_profile.points // 1000) + 1
        user_profile.save()
        
        serializer = self.get_serializer(progress)
        return Response(serializer.data)
