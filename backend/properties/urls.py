from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_nested import routers
from .views import PropertyViewSet, ReviewViewSet

router = DefaultRouter()
router.register(r'properties', PropertyViewSet)

properties_router = routers.NestedSimpleRouter(router, r'properties', lookup='property')
properties_router.register(r'reviews', ReviewViewSet, basename='property-reviews')

urlpatterns = [
    path('', include(router.urls)),
    path('', include(properties_router.urls)),
]
