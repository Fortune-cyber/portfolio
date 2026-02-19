from django.db import models


class Profile(models.Model):
    name = models.CharField(max_length=120)
    title = models.CharField(max_length=160, blank=True)
    summary = models.TextField(blank=True)
    about = models.TextField(blank=True)
    location = models.CharField(max_length=120, blank=True)
    email = models.EmailField(blank=True)
    image_url = models.URLField(blank=True)
    image = models.ImageField(upload_to="profiles/", blank=True, null=True)
    about_image = models.ImageField(upload_to="profiles/about/", blank=True, null=True)
    focus = models.JSONField(default=list, blank=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return self.name


class Project(models.Model):
    name = models.CharField(max_length=160)
    description = models.TextField(blank=True)
    year = models.CharField(max_length=10, blank=True)
    stack = models.JSONField(default=list, blank=True, null=True)
    url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)
    featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def __str__(self) -> str:
        return self.name


class HomepageSection(models.Model):
    title = models.CharField(max_length=200)
    body = models.TextField(blank=True)
    metrics = models.JSONField(default=list, blank=True, null=True)
    image = models.ImageField(upload_to="homepage/", blank=True, null=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.title


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} <{self.email}>"
