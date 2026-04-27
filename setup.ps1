Write-Host "Starting Django Backend Setup..." -ForegroundColor Green

# Navigate to django_backend
Push-Location django_backend

# Run migrations
Write-Host "Running migrations..." -ForegroundColor Yellow
python manage.py migrate

# Create superuser
Write-Host "Creating superuser..." -ForegroundColor Yellow
Write-Host "Enter superuser details:"
python manage.py createsuperuser

Pop-Location

Write-Host "Backend setup complete!" -ForegroundColor Green
Write-Host "To start the server, run: python manage.py runserver" -ForegroundColor Cyan
