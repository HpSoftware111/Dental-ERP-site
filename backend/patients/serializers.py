from rest_framework import serializers
from .models import Patient, MedicalHistory


class MedicalHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MedicalHistory
        fields = [
            'id', 'allergies', 'current_medications', 'chronic_conditions',
            'blood_type', 'blood_pressure', 'last_medical_update', 'notes',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['created_at', 'updated_at']


class PatientSerializer(serializers.ModelSerializer):
    medical_history = serializers.SerializerMethodField()

    class Meta:
        model = Patient
        fields = [
            'id', 'patient_id', 'first_name', 'last_name', 'birth_date', 'gender',
            'id_document', 'phone', 'email', 'address', 'is_active', 'notes',
            'created_at', 'updated_at', 'medical_history',
        ]
        read_only_fields = ['patient_id', 'created_at', 'updated_at']
        extra_kwargs = {'email': {'allow_blank': True, 'required': False}}

    def get_medical_history(self, obj):
        try:
            return MedicalHistorySerializer(obj.medical_history).data
        except MedicalHistory.DoesNotExist:
            return None

    def to_internal_value(self, data):
        # Normalize empty strings to None; accept ISO datetime and convert to date-only (YYYY-MM-DD)
        data = dict(data)
        bd = data.get('birth_date')
        if bd == '':
            data['birth_date'] = None
        elif isinstance(bd, str) and 'T' in bd:
            data['birth_date'] = bd[:10]
        if 'medical_history' in data and isinstance(data['medical_history'], dict):
            mh = dict(data['medical_history'])
            if mh.get('last_medical_update') == '':
                mh['last_medical_update'] = None
            elif isinstance(mh.get('last_medical_update'), str) and 'T' in mh['last_medical_update']:
                mh['last_medical_update'] = mh['last_medical_update'][:10]
            data['medical_history'] = mh
        ret = super().to_internal_value(data)
        if 'medical_history' in data:
            ret['medical_history'] = data['medical_history']
        return ret

    def create(self, validated_data):
        mh_data = validated_data.pop('medical_history', None)
        if mh_data is not None:
            # Remove read-only/extra keys and normalize empty date
            mh_data = {k: v for k, v in mh_data.items() if k in [
                'allergies', 'current_medications', 'chronic_conditions',
                'blood_type', 'blood_pressure', 'last_medical_update', 'notes',
            ]}
            if mh_data.get('last_medical_update') == '':
                mh_data['last_medical_update'] = None
            mh_ser = MedicalHistorySerializer(data=mh_data)
            mh_ser.is_valid(raise_exception=True)
            mh_data = mh_ser.validated_data
        patient = Patient.objects.create(**validated_data)
        if mh_data is not None:
            MedicalHistory.objects.create(patient=patient, **mh_data)
        return patient

    def update(self, instance, validated_data):
        mh_data = validated_data.pop('medical_history', None)
        if mh_data is not None:
            mh_data = {k: v for k, v in mh_data.items() if k in [
                'allergies', 'current_medications', 'chronic_conditions',
                'blood_type', 'blood_pressure', 'last_medical_update', 'notes',
            ]}
            if mh_data.get('last_medical_update') == '':
                mh_data['last_medical_update'] = None
            mh_ser = MedicalHistorySerializer(data=mh_data)
            mh_ser.is_valid(raise_exception=True)
            mh_data = mh_ser.validated_data
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if mh_data is not None:
            mh, _ = MedicalHistory.objects.get_or_create(patient=instance)
            for attr, value in mh_data.items():
                setattr(mh, attr, value)
            mh.save()
        return instance
