from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Property, Review
from .serializers import PropertySerializer, ReviewSerializer

class IsLandlordOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.user_type == 'landlord'

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.landlord == request.user

class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsLandlordOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    
    filterset_fields = {
        'property_type': ['exact'],
        'county': ['iexact'],
        'subcounty': ['iexact'],
        'town': ['iexact'],
        'price_kes': ['gte', 'lte'],
        'number_of_rooms': ['gte'],
    }
    search_fields = ['title', 'description', 'town', 'estate']
    ordering_fields = ['price_kes', 'created_at']

    def perform_create(self, serializer):
        serializer.save(landlord=self.request.user)

class ReviewViewSet(viewsets.ModelViewSet):
    dataset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        return Review.objects.filter(property_id=self.kwargs['property_pk'])

    def perform_create(self, serializer):
        property_id = self.kwargs['property_pk']
        property_instance = Property.objects.get(pk=property_id)
        serializer.save(tenant=self.request.user, property=property_instance)
