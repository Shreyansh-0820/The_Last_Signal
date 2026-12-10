from rest_framework import serializers
from .models import SafetyAssessment


class SafetyAssessmentSerializer(serializers.ModelSerializer):

    security_level = serializers.CharField(
        read_only=True
    )

    class Meta:

        model = SafetyAssessment

        fields = [
            "id",
            "two_factor_auth",
            "unique_passwords",
            "software_updates",
            "regular_backups",
            "verify_links",
            "reporting_awareness",
            "score",
            "security_level",
            "created_at"
        ]

        read_only_fields = [
            "id",
            "score",
            "security_level",
            "created_at"
        ]

        extra_kwargs = {
            "two_factor_auth": {"required": True},
            "unique_passwords": {"required": True},
            "software_updates": {"required": True},
            "regular_backups": {"required": True},
            "verify_links": {"required": True},
            "reporting_awareness": {"required": True}
        }