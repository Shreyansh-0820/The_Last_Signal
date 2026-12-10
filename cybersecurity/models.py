from django.db import models
from django.contrib.auth.models import User


class SafetyAssessment(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="safety_assessments"
    )

    two_factor_auth = models.BooleanField(default=False)

    unique_passwords = models.BooleanField(default=False)

    software_updates = models.BooleanField(default=False)

    regular_backups = models.BooleanField(default=False)

    verify_links = models.BooleanField(default=False)

    reporting_awareness = models.BooleanField(default=False)

    score = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def security_level(self):

        if self.score >= 80:
            return "Strong Security"

        elif self.score >= 50:
            return "Moderate Security"

        else:
            return "Needs Improvement"

    def save(self, *args, **kwargs):

        answers = [
            self.two_factor_auth,
            self.unique_passwords,
            self.software_updates,
            self.regular_backups,
            self.verify_links,
            self.reporting_awareness
        ]

        self.score = round((sum(answers) / 6) * 100)

        super().save(*args, **kwargs)

    def __str__(self):

        return f"{self.user.username} - {self.score}%"