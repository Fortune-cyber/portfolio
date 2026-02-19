from rest_framework import serializers

from .models import ContactMessage, HomepageSection, Profile, Project


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = (
            "id",
            "name",
            "title",
            "summary",
            "about",
            "location",
            "email",
            "image_url",
            "image",
            "about_image",
            "focus",
            "updated_at",
        )


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = (
            "id",
            "name",
            "description",
            "year",
            "stack",
            "url",
            "github_url",
            "order",
            "featured",
        )


class HomepageSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageSection
        fields = (
            "id",
            "title",
            "body",
            "metrics",
            "image",
            "order",
            "is_active",
        )


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ("id", "name", "email", "message", "created_at")
        read_only_fields = ("id", "created_at")
