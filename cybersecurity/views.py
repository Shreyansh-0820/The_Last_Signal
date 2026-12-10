from django.shortcuts import render
from django.contrib.auth.decorators import login_required

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import SafetyAssessment
from .serializers import SafetyAssessmentSerializer


SECURITY_PRACTICES = [
    (
        "two_factor_auth",
        "Two-Factor Authentication",
        "Enable two-factor authentication on important accounts."
    ),
    (
        "unique_passwords",
        "Password Security",
        "Use strong and unique passwords for every account."
    ),
    (
        "software_updates",
        "Software Updates",
        "Enable automatic operating system and application updates."
    ),
    (
        "regular_backups",
        "Data Backups",
        "Maintain regular and protected backups of important files."
    ),
    (
        "verify_links",
        "Phishing Protection",
        "Verify suspicious links and senders before taking action."
    ),
    (
        "reporting_awareness",
        "Cybercrime Awareness",
        "For financial cyber fraud in India, contact your bank and call 1930. Use cybercrime.gov.in to report incidents."
    )
]


def get_recommendations(assessment):

    recommendations = []

    for field, title, advice in SECURITY_PRACTICES:

        if not getattr(assessment, field):

            recommendations.append({
                "title": title,
                "advice": advice
            })

    return recommendations


@login_required
def protect(request):

    return render(request, "protect.html")


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def assessment_api(request):

    if request.method == "GET":

        assessment = SafetyAssessment.objects.filter(
            user=request.user
        ).order_by("-created_at", "-id").first()

        if assessment is None:

            return Response({
                "assessment": None,
                "recommendations": []
            })

        serializer = SafetyAssessmentSerializer(assessment)

        return Response({
            "assessment": serializer.data,
            "recommendations": get_recommendations(assessment)
        })

    serializer = SafetyAssessmentSerializer(
        data=request.data
    )

    if serializer.is_valid():

        assessment = serializer.save(user=request.user)

        return Response({
            "assessment": serializer.data,
            "recommendations": get_recommendations(assessment)
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
from rest_framework.permissions import AllowAny
from .incident_data import INCIDENTS


def respond(request):

    return render(request, "respond.html", {
        "incidents": INCIDENTS
    })


@api_view(["GET"])
@permission_classes([AllowAny])
def incident_api(request, incident_type):

    incident = INCIDENTS.get(incident_type)

    if incident is None:

        return Response(
            {
                "error": "Incident type not found."
            },
            status=status.HTTP_404_NOT_FOUND
        )

    return Response({
        "incident_type": incident_type,
        **incident
    })