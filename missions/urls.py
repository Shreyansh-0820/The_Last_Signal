from django.urls import path
from django.contrib.auth import views as auth_views
from . import views



urlpatterns = [

    path('', views.home, name='home'),

    path('mission/1/', views.mission1, name='mission1'),

    path('mission/2/', views.mission2, name='mission2'),

    path('mission/3/', views.mission3, name='mission3'),

    path('victory/', views.victory, name='victory'),


    path('register/', views.register, name='register'),

    path(
        'login/',
        auth_views.LoginView.as_view(
            template_name='login.html',
            redirect_authenticated_user=True
        ),
        name='login'
    ),

    path(
        'logout/',
        auth_views.LogoutView.as_view(),
        name='logout'
    ),

    path(
        'dashboard/',
        views.dashboard,
        name='dashboard'
    ),

]