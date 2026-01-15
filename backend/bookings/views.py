from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Booking
from .serializers import BookingSerializer

class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.user_type == 'landlord':
            # Landlords see bookings for their properties
            return Booking.objects.filter(property__landlord=user)
        # Tenants see their own bookings
        return Booking.objects.filter(tenant=user)

    @action(detail=True, methods=['post'])
    def confirm_payment(self, request, pk=None):
        booking = self.get_object()
        phone_number = request.data.get('phone_number', '')
        
        # In a real app, this would trigger STK push and wait for callback.
        # Here we simulate the immediate result.
        from .utils import simulate_mpesa_stk_push
        result = simulate_mpesa_stk_push(phone_number, booking.total_amount)
        
        if result['success']:
            booking.mpesa_transaction_code = result['transaction_code']
            booking.status = 'confirmed'
            booking.save()
            return Response({
                'status': 'payment confirmed', 
                'booking_status': booking.status,
                'transaction_code': result['transaction_code']
            })
        
        return Response({'error': result['message']}, status=status.HTTP_400_BAD_REQUEST)
