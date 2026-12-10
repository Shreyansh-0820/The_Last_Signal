from django.contrib import admin
from .models import PlayerProgress, CyberTrainingProgress


@admin.register(PlayerProgress)
class PlayerProgressAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "xp",
        "mission1_completed",
        "mission2_completed",
        "mission3_completed",
        "started_at",
        "completed_at",
    )

    search_fields = ("user__username",)


@admin.register(CyberTrainingProgress)
class CyberTrainingProgressAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "xp",
        "rank",
        "completed_missions",
        "progress_percentage",
        "mission1_completed",
        "mission2_completed",
        "mission3_completed",
        "started_at",
        "completed_at",
    )

    search_fields = ("user__username",)

    list_filter = (
        "mission1_completed",
        "mission2_completed",
        "mission3_completed",
    )

    ordering = ("-xp",)