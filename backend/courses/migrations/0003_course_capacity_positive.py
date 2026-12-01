from django.db import migrations, models
from django.core.validators import MinValueValidator
from django.db.models import Q


class Migration(migrations.Migration):
    dependencies = [
        ('courses', '0002_alter_course_created_by_alter_course_instructor'),
    ]

    operations = [
        migrations.AlterField(
            model_name='course',
            name='capacity',
            field=models.PositiveIntegerField(
                validators=[MinValueValidator(1)]
            ),
        ),
        migrations.AddConstraint(
            model_name='course',
            constraint=models.CheckConstraint(
                condition=Q(capacity__gte=1),
                name='course_capacity_at_least_one',
            ),
        ),
    ]
