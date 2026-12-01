from django.core.validators import MinValueValidator
from django.db import models
from django.db.models import Q
from users.models import User


class Course(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    instructor = models.CharField(max_length=255, blank=True)
    schedule = models.CharField(max_length=100)
    capacity = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
    )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=Q(capacity__gte=1),
                name='course_capacity_at_least_one',
            ),
        ]

    def __str__(self):
        return self.title
