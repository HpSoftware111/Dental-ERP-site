# YMoraDental - Sistema EHR

Sistema de historia clínica electrónica para YMoraDental. Backend Django 4.2 + React 18 + Material UI.

## Requisitos

- **Backend:** Python 3.10+ (3.13 recomendado; si usas 3.13, drf-yasg se añade en M8)
- **Frontend:** Node.js 18+

## Desarrollo local

### Backend (Django)

```bash
cd dental_ehr/backend
python -m venv venv
# Windows:
.\venv\Scripts\Activate.ps1
# Linux/Mac:
# source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API: http://127.0.0.1:8000/admin/ y http://127.0.0.1:8000/api/

**Autenticación:** La app requiere iniciar sesión. Cree un usuario de staff para probar:

```bash
python manage.py createsuperuser
```

Use ese usuario y contraseña en http://localhost:3000/login (después de levantar el frontend).

**Cuenta de prueba:** Para crear un usuario de desarrollo rápido:

```bash
python manage.py create_test_user
```

Inicia sesión con **Usuario:** `test` **Contraseña:** `test123`.

### Frontend (React)

```bash
cd dental_ehr/frontend
npm install
npm run dev
```

App: http://localhost:3000 (el proxy envía /api y /media al backend en el puerto 8000).

## Estructura del proyecto

- `backend/` – Django 4.2, DRF, SQLite, configuración para cPanel
- `frontend/` – React 18, MUI 5, tema alineado con ymoradental.com
- **M1** completado: proyecto base, tema, proxy, preparación cPanel (static/media, Passenger, .htaccess)

## Despliegue cPanel (M8)

- `STATIC_ROOT` y `MEDIA_ROOT` en `backend/config/settings.py` (producción)
- `backend/passenger_wsgi.py` – entrada WSGI para Passenger
- `backend/.htaccess` – reescrituras y rutas estáticas/media
- Variables de entorno: `DEPLOYMENT=production`, `DJANGO_SECRET_KEY`, `ALLOWED_HOSTS`

## Próximos hitos

- **M2:** Pacientes (modelos, API CRUD, lista/formulario, PatientContext)
- **M3:** Visitas y línea de tiempo clínica
- **M4:** Firma digital (tablet)
- **M5:** Fotos clínicas
- **M6:** Búsqueda e informes PDF
- **M7:** UI en español y estilo ymoradental.com
- **M8:** Pruebas y despliegue final
