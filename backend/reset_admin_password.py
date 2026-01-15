import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()
username = 'admin'
new_password = 'adminpassword123'

try:
    user = User.objects.get(username=username)
    user.set_password(new_password)
    user.user_type = 'admin' # Ensure they are an admin
    user.save()
    print(f"SUCCESS: Password for '{username}' has been reset to '{new_password}'.")
except User.DoesNotExist:
    print(f"ERROR: User '{username}' does not exist.")
except Exception as e:
    print(f"ERROR: {e}")
