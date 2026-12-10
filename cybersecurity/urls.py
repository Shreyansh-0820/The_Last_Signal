from django.urls import path
from . import views


urlpatterns = [

    path(
        "protect/",
        views.protect,
        name="protect"
    ),

    path(
        "api/assessment/",
        views.assessment_api,
        name="assessment_api"
    ),

    path(
        "respond/",
        views.respond,
        name="respond"
    ),

    path(
        "api/incidents/<slug:incident_type>/",
        views.incident_api,
        name="incident_api"
    ),

]