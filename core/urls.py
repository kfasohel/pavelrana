from django.urls import path
from .views import index

app_name = 'core'

urlpatterns = [
    # This matches the root URL of whatever path is pointed to this app
    path('', index, name='index'),
]