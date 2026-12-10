from django.db import models
from django.contrib.auth.models import User


# OLD PUZZLE GAME PROGRESS

class PlayerProgress(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    xp = models.PositiveIntegerField(default=0)

    mission1_completed = models.BooleanField(default=False)
    mission2_completed = models.BooleanField(default=False)
    mission3_completed = models.BooleanField(default=False)

    started_at = models.DateTimeField(auto_now_add=True)

    completed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    @property
    def completed_missions(self):
        return sum([
            self.mission1_completed,
            self.mission2_completed,
            self.mission3_completed
        ])

    @property
    def progress_percentage(self):
        return round((self.completed_missions / 3) * 100)

    @property
    def rank(self):
        if self.xp >= 600:
            return "ELITE AGENT"
        elif self.xp >= 300:
            return "SPECIAL AGENT"
        elif self.xp >= 100:
            return "INVESTIGATOR"

        return "ROOKIE"

    def __str__(self):
        return self.user.username


# NEW CYBERSECURITY TRAINING PROGRESS

class CyberTrainingProgress(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="cyber_training_progress"
    )

    xp = models.PositiveIntegerField(default=0)

    mission1_completed = models.BooleanField(default=False)
    mission2_completed = models.BooleanField(default=False)
    mission3_completed = models.BooleanField(default=False)

    started_at = models.DateTimeField(auto_now_add=True)

    completed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    @property
    def completed_missions(self):
        return sum([
            self.mission1_completed,
            self.mission2_completed,
            self.mission3_completed
        ])

    @property
    def progress_percentage(self):
        return round((self.completed_missions / 3) * 100)

    @property
    def rank(self):
        if self.xp >= 600:
            return "ELITE AGENT"
        elif self.xp >= 300:
            return "SPECIAL AGENT"
        elif self.xp >= 100:
            return "INVESTIGATOR"

        return "ROOKIE"

    def __str__(self):
        return f"{self.user.username} - Cyber Training"