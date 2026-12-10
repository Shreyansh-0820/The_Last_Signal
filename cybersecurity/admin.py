from django.contrib import admin
from .models import SafetyAssessment


@admin.register(SafetyAssessment)
class SafetyAssessmentAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "score",
        "security_level",
        "created_at"
    )

    search_fields = (
        "user__username",
    )

    list_filter = (
        "created_at",
        "two_factor_auth",
        "unique_passwords",
        "regular_backups"
    )

    readonly_fields = (
        "score",
        "created_at"
    )

    ordering = (
        "-created_at",
    )