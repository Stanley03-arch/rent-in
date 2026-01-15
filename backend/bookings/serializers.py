from rest_framework import serializers
from .models import Booking
from properties.serializers import PropertySerializer

class BookingSerializer(serializers.ModelSerializer):
    property_details = PropertySerializer(source='property', read_only=True)
    
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ('tenant', 'status', 'total_amount', 'booking_date')

    def create(self, validated_data):
        # Calculate total amount based on property price (Simple logic for now)
        # In real app, calculate days * price
        property_instance = validated_data.get('property')
        if property_instance:
             # Just using property price as base for now, ideally (end - start) * price
             validated_data['total_amount'] = property_instance.price_kes
        
        request = self.context.get('request')
        if request and hasattr(request, 'user'):
            validated_data['tenant'] = request.user
            
        return super().create(validated_data)
