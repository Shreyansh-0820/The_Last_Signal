from django.shortcuts import render, redirect
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.decorators import login_required
from .models import CyberTrainingProgress
from django.utils import timezone
from django.db.models import F, ExpressionWrapper, DurationField
from cybersecurity.models import SafetyAssessment
from cybersecurity.views import get_recommendations

def home(request):
    return render(request, 'home.html')


def register(request):

    if request.user.is_authenticated:
        return redirect('dashboard')

    if request.method == 'POST':

        form = UserCreationForm(request.POST)

        if form.is_valid():
            user = form.save()
            login(request, user)

            return redirect('dashboard')

    else:
        form = UserCreationForm()

    return render(request, 'register.html', {'form': form})


@login_required
def dashboard(request):

    progress, created = CyberTrainingProgress.objects.get_or_create(
        user=request.user
    )

    leaderboard = CyberTrainingProgress.objects.select_related(
        "user"
    ).annotate(
        completion_time=ExpressionWrapper(
            F("completed_at") - F("started_at"),
            output_field=DurationField()
        )
    ).order_by(
        "-xp",
        F("completion_time").asc(nulls_last=True),
        "id"
    )[:10]

    return render(request, "dashboard.html", {
        "progress": progress,
        "leaderboard": leaderboard
    })
@login_required
def mission1(request):

    progress, created = CyberTrainingProgress.objects.get_or_create(
        user=request.user
    )

    error = None

    if request.method == "POST":

        answer = request.POST.get("answer", "").strip().upper()

        if answer == "REPORT":

            CyberTrainingProgress.objects.filter(
                user=request.user,
                mission1_completed=False
            ).update(
                mission1_completed=True,
                xp=F("xp") + 100
            )

            return redirect("mission1")

        else:

            error = (
                "Unsafe action detected. Examine the sender, "
                "suspicious link and urgent language again."
            )

    return render(request, "mission1.html", {
        "progress": progress,
        "error": error
    })
@login_required
def mission2(request):

    progress, created = CyberTrainingProgress.objects.get_or_create(
        user=request.user
    )

    if not progress.mission1_completed:
        return redirect("dashboard")

    error = None

    if request.method == "POST":

        answer = request.POST.get("answer", "").strip().upper()

        if answer == "ISOLATE":

            CyberTrainingProgress.objects.filter(
                user=request.user,
                mission1_completed=True,
                mission2_completed=False
            ).update(
                mission2_completed=True,
                xp=F("xp") + 200
            )

            return redirect("mission2")

        else:

            error = (
                "Unsafe response detected. Your action could "
                "increase the damage. Investigate the evidence again."
            )

    return render(request, "mission2.html", {
        "progress": progress,
        "error": error
    })
@login_required
def mission3(request):

    progress, created = CyberTrainingProgress.objects.get_or_create(
        user=request.user
    )

    if not progress.mission1_completed or not progress.mission2_completed:
        return redirect("dashboard")

    error = None

    if request.method == "POST":

        answer = request.POST.get("answer", "").strip().upper()

        if answer == "RECOVER":

            CyberTrainingProgress.objects.filter(
                user=request.user,
                mission1_completed=True,
                mission2_completed=True,
                mission3_completed=False
            ).update(
                mission3_completed=True,
                xp=F("xp") + 300,
                completed_at=timezone.now()
            )

            return redirect("mission3")

        else:

            error = (
                "Critical response failure. Your decision "
                "could cause further data loss. "
                "Re-examine the evidence."
            )

    return render(request, "mission3.html", {
        "progress": progress,
        "error": error
    })

@login_required
def victory(request):

    progress, created = CyberTrainingProgress.objects.get_or_create(
        user=request.user
    )

    # Allow report only after completing all missions

    if progress.completed_missions != 3:
        return redirect("dashboard")

    # Fetch user's latest safety assessment

    assessment = SafetyAssessment.objects.filter(
        user=request.user
    ).order_by("-created_at", "-id").first()

    # Generate personalized recommendations

    recommendations = []

    if assessment:
        recommendations = get_recommendations(assessment)

    # Send report data to frontend

    context = {

        "progress": progress,

        "assessment": assessment,

        "recommendations": recommendations,

    }

    return render(
        request,
        "victory.html",
        context
    )