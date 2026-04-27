from rest_framework import serializers
from .models import TrainingSection, Situation, Simulation, UserProgress

class TrainingSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingSection
        fields = ["id", "title", "description", "progress", "order"]

class SituationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Situation
        fields = ["id", "title", "description", "difficulty", "icon"]

class SimulationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Simulation
        fields = ["id", "title", "description", "difficulty", "duration"]

class UserProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProgress
        fields = ["id", "user", "total_points", "sections_completed", "simulations_completed"]
