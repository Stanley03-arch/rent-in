from rest_framework import serializers
from .models import Property, Review
from users.serializers import UserSerializer

class ReviewSerializer(serializers.ModelSerializer):
    tenant_name = serializers.ReadOnlyField(source='tenant.username')

    class Meta:
        model = Review
        fields = ('id', 'tenant', 'tenant_name', 'rating', 'comment', 'created_at')
        read_only_fields = ('tenant', 'created_at')

class PropertySerializer(serializers.ModelSerializer):
    landlord_details = UserSerializer(source='landlord', read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    
    class Meta:
        model = Property
        fields = '__all__'
        read_only_fields = ('landlord', 'created_at', 'status', 'approved_by', 'price_usd')

    def create(self, validated_data):
        # Assign current user as landlord
        request = self.context.get('request')
        if request and hasattr(request, 'user'):
            validated_data['landlord'] = request.user
        return super().create(validated_data)
