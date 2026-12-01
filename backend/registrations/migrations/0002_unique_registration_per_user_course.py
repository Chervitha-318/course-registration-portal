from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ('registrations', '0001_initial'),
    ]

    operations = [
        migrations.AddConstraint(
            model_name='registration',
            constraint=models.UniqueConstraint(
                fields=('user', 'course'),
                name='unique_registration_per_user_course',
            ),
        ),
    ]
