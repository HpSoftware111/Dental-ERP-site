from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q

from .models import Patient
from .serializers import PatientSerializer


class PatientViewSet(viewsets.ModelViewSet):
    """
    CRUD for patients. List is paginated (20 per page).
    DELETE performs soft delete (is_active=False).
    """
    serializer_class = PatientSerializer
    queryset = Patient.objects.filter(is_active=True).order_by('-created_at')

    def get_queryset(self):
        qs = Patient.objects.filter(is_active=True).order_by('-created_at')
        q = self.request.query_params.get('q', '').strip()
        if q:
            qs = qs.filter(
                Q(patient_id__icontains=q)
                | Q(first_name__icontains=q)
                | Q(last_name__icontains=q)
                | Q(phone__icontains=q)
                | Q(email__icontains=q)
                | Q(id_document__icontains=q)
            )
        return qs.order_by('-created_at')

    def perform_destroy(self, instance):
        instance.is_active = False
        instance.save()

    @action(detail=False, methods=['get'], url_path='search')
    def search(self, request):
        """GET /api/patients/search/?q=... - same as list with ?q= for convenience."""
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)
