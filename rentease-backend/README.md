# RentEase Backend Starter

## Windows PowerShell setup
```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python manage.py check
python manage.py runserver
```
Open http://127.0.0.1:8000/

Note: SQLite is used temporarily for the first startup check. We will configure
PostgreSQL and create the custom user model before running the project's first
real migrations.
