import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

print("--- ALL USERS ---")
for u in User.objects.all():
    print(f"ID: {u.id} | Username: {u.username} | Email: {u.email} | Type: {u.user_type} | Active: {u.is_active}")

print("\n--- SPECIFIC CHECKS ---")
try:
    admin_user = User.objects.get(username='admin')
    print(f"User with username='admin' Found: Email='{admin_user.email}'")
except User.DoesNotExist:
    print("User with username='admin' NOT FOUND")

try:
    email_user = User.objects.get(email='admin@rentin.com')
    print(f"User with email='admin@rentin.com' Found: Username='{email_user.username}'")
except User.DoesNotExist:
    print("User with email='admin@rentin.com' NOT FOUND")
