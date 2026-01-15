from django.db import models
from django.conf import settings
# We need to import Property model string to avoid circular imports if possible, or use string reference

class Booking(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending Payment'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    )

    property = models.ForeignKey('properties.Property', on_delete=models.CASCADE, related_name='bookings')
    tenant = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings')
    booking_date = models.DateTimeField(auto_now_add=True)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True) # Optional for indefinite rentals
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    mpesa_transaction_code = models.CharField(max_length=50, blank=True, null=True)

    def __str__(self):
        return f"Booking {self.id} - {self.property.title}"
