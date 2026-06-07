"""Backend API tests for Michelle Hair Salon"""
import os
import pytest
import requests
from pathlib import Path
from dotenv import load_dotenv

# Load frontend .env to get REACT_APP_BACKEND_URL (public preview URL)
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")
BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Health endpoint ---
class TestHealth:
    def test_health_ok(self, api):
        r = api.get(f"{BASE_URL}/api/health", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["status"] == "ok"
        assert "email_configured" in data
        assert isinstance(data["email_configured"], bool)
        # RESEND_API_KEY is empty by design
        assert data["email_configured"] is False


# --- Bookings CRUD ---
class TestBookings:
    created_id = None

    def test_create_booking_valid(self, api):
        payload = {
            "name": "TEST_Anna Nowak",
            "phone": "+48518829911",
            "email": "test_anna@example.com",
            "service": "Koloryzacja",
            "preferred_date": "2026-02-15",
            "preferred_time": "14:00",
            "message": "TEST booking",
            "language": "pl",
        }
        r = api.post(f"{BASE_URL}/api/bookings", json=payload, timeout=20)
        assert r.status_code in (200, 201), r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["service"] == payload["service"]
        assert data["email_sent"] is False  # No RESEND_API_KEY set
        assert "created_at" in data
        TestBookings.created_id = data["id"]

    def test_booking_persisted_in_list(self, api):
        assert TestBookings.created_id is not None
        r = api.get(f"{BASE_URL}/api/bookings", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        ids = [b["id"] for b in items]
        assert TestBookings.created_id in ids

    def test_bookings_sorted_desc(self, api):
        r = api.get(f"{BASE_URL}/api/bookings", timeout=15)
        assert r.status_code == 200
        items = r.json()
        if len(items) >= 2:
            assert items[0]["created_at"] >= items[1]["created_at"]

    def test_create_invalid_short_name(self, api):
        payload = {"name": "A", "phone": "+48518829911", "service": "Koloryzacja"}
        r = api.post(f"{BASE_URL}/api/bookings", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_missing_required(self, api):
        # missing service
        payload = {"name": "TEST_User", "phone": "+48518829911"}
        r = api.post(f"{BASE_URL}/api/bookings", json=payload, timeout=15)
        assert r.status_code == 422

    def test_create_minimal_valid(self, api):
        payload = {"name": "TEST_Min", "phone": "123456", "service": "Strzyżenie"}
        r = api.post(f"{BASE_URL}/api/bookings", json=payload, timeout=20)
        assert r.status_code in (200, 201)
        data = r.json()
        assert data["email_sent"] is False
        assert data["language"] == "pl"  # default
