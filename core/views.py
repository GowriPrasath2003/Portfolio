from django.shortcuts import render

def index(request):
    """Renders Gowri Prasath's portfolio homepage."""
    context = {
        'page_title': 'Gowri Prasath | Full Stack Developer',
    }
    return render(request, 'index.html', context)