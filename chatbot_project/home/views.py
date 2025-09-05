# home/views.py
from django.shortcuts import render

def home(request):
    """
    Render the home page with chatbot functionality
    """
    context = {
        'title': 'Welcome to Our Platform',
        'description': 'Experience seamless communication with our intelligent chatbot'
    }
    return render(request, 'home/index.html', context)