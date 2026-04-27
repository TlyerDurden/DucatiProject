from django.contrib import admin
from .models import TrainingSection, Situation, Simulation, UserProgress

@admin.register(TrainingSection)
class TrainingSectionAdmin(admin.ModelAdmin):
    list_display = ["title", "progress", "order"]
    list_editable = ["progress", "order"]

@admin.register(Situation)
class SituationAdmin(admin.ModelAdmin):
    list_display = ["title", "difficulty"]
    list_filter = ["difficulty"]

@admin.register(Simulation)
class SimulationAdmin(admin.ModelAdmin):
    list_display = ["title", "difficulty", "duration"]
    list_filter = ["difficulty"]

@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ["user", "total_points", "sections_completed", "simulations_completed"]
