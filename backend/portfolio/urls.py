from django.urls import path

from .views import ContactView, HomepageSectionListView, ProfileView, ProjectListView

urlpatterns = [
    path("profile/", ProfileView.as_view(), name="profile"),
    path("projects/", ProjectListView.as_view(), name="projects"),
    path("homepage-sections/", HomepageSectionListView.as_view(), name="homepage-sections"),
    path("contact/", ContactView.as_view(), name="contact"),
]
