@echo off
cd django_backend
echo Installing dependencies...
pip install -r requirements.txt
echo Running migrations...
python manage.py migrate
echo Creating superuser...
python manage.py createsuperuser
echo Backend setup complete!
pause
