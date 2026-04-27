from django.db import models
from users.models import UserProfile

class TrainingSection(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    progress = models.IntegerField(default=0)
    order = models.IntegerField(default=0)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["order"]


class Situation(models.Model):
    DIFFICULTY_CHOICES = [
        ("easy", "Easy"),
        ("medium", "Medium"),
        ("hard", "Hard"),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES)
    icon = models.CharField(max_length=50, default="fas fa-book")

    def __str__(self):
        return self.title


class Simulation(models.Model):
    DIFFICULTY_CHOICES = [
        ("easy", "Easy"),
        ("medium", "Medium"),
        ("hard", "Hard"),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES)
    duration = models.IntegerField(default=30)  # minutes

    def __str__(self):
        return self.title


class UserProgress(models.Model):
    user = models.OneToOneField(UserProfile, on_delete=models.CASCADE)
    total_points = models.IntegerField(default=0)
    sections_completed = models.IntegerField(default=0)
    simulations_completed = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.user.full_name} - Progress"
