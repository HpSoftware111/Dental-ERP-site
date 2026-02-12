from django.contrib import admin
from .models import Patient, MedicalHistory


class MedicalHistoryInline(admin.StackedInline):
    model = MedicalHistory
    extra = 0
    verbose_name = 'Historial médico'
    verbose_name_plural = 'Historial médico'


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ('patient_id', 'first_name', 'last_name', 'phone', 'is_active', 'created_at')
    list_filter = ('is_active', 'gender')
    search_fields = ('patient_id', 'first_name', 'last_name', 'phone', 'email', 'id_document')
    inlines = [MedicalHistoryInline]
    date_hierarchy = 'created_at'


@admin.register(MedicalHistory)
class MedicalHistoryAdmin(admin.ModelAdmin):
    list_display = ('patient', 'blood_type', 'last_medical_update')
    search_fields = ('patient__patient_id', 'patient__first_name', 'patient__last_name')
