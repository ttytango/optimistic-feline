from django.urls import path
from user.views import register, login_view, logout_view, current_user

app_name = 'user'

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
    path('me/', current_user, name='current_user'),
]
