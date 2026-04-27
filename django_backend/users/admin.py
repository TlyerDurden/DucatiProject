from django.contrib import admin
from .models import UserProfile, Activity, FAQ

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ["full_name", "points", "level", "created_at"]
    search_fields = ["full_name", "user__email"]
    list_filter = ["level", "created_at"]

@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ["user", "activity_type", "title", "points_earned", "created_at"]
    list_filter = ["activity_type", "created_at"]
    search_fields = ["user__full_name", "title"]

@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ["question", "order"]
    list_editable = ["order"]
