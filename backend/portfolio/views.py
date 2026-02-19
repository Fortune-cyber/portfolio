from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import HomepageSection, Profile, Project
from .serializers import (
    ContactMessageSerializer,
    HomepageSectionSerializer,
    ProfileSerializer,
    ProjectSerializer,
)


class ProfileView(APIView):
    def get(self, request):
        profile, _ = Profile.objects.get_or_create(
            pk=1,
            defaults={
                "name": "Fortune Nwakanma",
                "title": "Fullstack Web Developer",
                "summary": "I build clean, minimal interfaces and sturdy backends.",
                "location": "United States",
                "email": "hello@example.com",
                "focus": ["React", "Django", "Python", "JavaScript", "Express"],
            },
        )
        return Response(ProfileSerializer(profile).data)


class ProjectListView(APIView):
    def get(self, request):
        featured = request.query_params.get("featured")
        projects = Project.objects.all()
        if featured is not None:
            if featured.lower() in ("true", "1", "yes"):
                projects = projects.filter(featured=True)
            elif featured.lower() in ("false", "0", "no"):
                projects = projects.filter(featured=False)
        return Response(ProjectSerializer(projects, many=True).data)


class HomepageSectionListView(APIView):
    def get(self, request):
        sections = HomepageSection.objects.filter(is_active=True)
        return Response(HomepageSectionSerializer(sections, many=True).data)


class ContactView(APIView):
    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
