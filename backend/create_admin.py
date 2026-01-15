import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()
email = 'admin@rentin.com'
password = 'adminpassword123'
username = 'admin'

if not User.objects.filter(email=email).exists():
    try:
        User.objects.create_superuser(username=username, email=email, password=password, user_type='admin')
        print(f"SUCCESS: Admin user created.\nEmail: {email}\nPassword: {password}")
    except Exception as e:
        print(f"ERROR: {e}")
else:
    print("INFO: Admin user already exists.")
