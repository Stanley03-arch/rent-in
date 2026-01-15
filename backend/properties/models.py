from django.db import models
from django.conf import settings

class Property(models.Model):
    PROPERTY_TYPES = (
        ('apartment', 'Apartment'),
        ('maisonette', 'Maisonette'),
        ('bungalow', 'Bungalow'),
        ('villa', 'Villa'),
        ('office', 'Office'),
        ('shop', 'Shop'),
    )
    
    STATUS_CHOICES = (
        ('pending', 'Pending Approval'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('booked', 'Booked'),
        ('available', 'Available'),
    )

    landlord = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='properties')
    title = models.CharField(max_length=255)
    description = models.TextField()
    property_type = models.CharField(max_length=50, choices=PROPERTY_TYPES)
    
    # Location
    county = models.CharField(max_length=100)
    subcounty = models.CharField(max_length=100)
    town = models.CharField(max_length=100)
    estate = models.CharField(max_length=100, blank=True)
    address = models.CharField(max_length=255, blank=True)
    
    # Details
    price_kes = models.DecimalField(max_digits=12, decimal_places=2)
    price_usd = models.DecimalField(max_digits=12, decimal_places=2, blank=True, null=True)
    number_of_rooms = models.IntegerField()
    amenities = models.JSONField(default=list) # Store as list of strings
    image = models.ImageField(upload_to='property_images/', blank=True, null=True) # Main image
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    approved_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_properties')

    def save(self, *args, **kwargs):
        # Auto-calculate USD price (mock conversion rate for now)
        if self.price_kes:
            self.price_usd = self.price_kes / 130 # Approx rate
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

class Review(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='reviews')
    tenant = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.property.title} - {self.rating}"
