from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import requests
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


class BookingCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=6, max_length=30)
    email: Optional[str] = None
    service: str
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None
    message: Optional[str] = ""
    language: Optional[str] = "pl"


class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None
    message: Optional[str] = ""
    language: Optional[str] = "pl"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    email_sent: bool = False


def send_booking_email(booking: dict) -> bool:
    """Send booking notification via Resend. Returns True if sent, False if key missing/error."""
    api_key = os.environ.get('RESEND_API_KEY', '').strip()
    to_email = os.environ.get('NOTIFICATION_EMAIL', 'michellehairsalon@gmail.com')
    from_email = os.environ.get('FROM_EMAIL', 'onboarding@resend.dev')

    if not api_key:
        logger.warning("RESEND_API_KEY not set — skipping email send (booking saved in DB).")
        return False

    html = f"""
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;padding:32px;background:#F8F5F2;color:#2A2A2A">
      <h2 style="font-family:'Playfair Display',serif;color:#B67C52;border-bottom:1px solid #D8B28C;padding-bottom:12px">
        Nowa rezerwacja — Michelle Hair Salon
      </h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">
        <tr><td style="padding:8px 0;font-weight:600">Imię:</td><td>{booking['name']}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Telefon:</td><td>{booking['phone']}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Email:</td><td>{booking.get('email') or '—'}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Usługa:</td><td>{booking['service']}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Data:</td><td>{booking.get('preferred_date') or '—'}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Godzina:</td><td>{booking.get('preferred_time') or '—'}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;vertical-align:top">Wiadomość:</td><td>{booking.get('message') or '—'}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600">Język:</td><td>{booking.get('language', 'pl').upper()}</td></tr>
      </table>
      <p style="margin-top:24px;color:#444444;font-size:13px">Wysłane automatycznie ze strony michellehairsalon.pl</p>
    </div>
    """
    try:
        r = requests.post(
            "https://api.resend.com/emails",
            headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
            json={
                "from": f"Michelle Hair Salon <{from_email}>",
                "to": [to_email],
                "subject": f"Nowa rezerwacja: {booking['name']} — {booking['service']}",
                "html": html,
                "reply_to": booking.get('email') or None,
            },
            timeout=10,
        )
        if r.status_code in (200, 202):
            logger.info(f"Resend email sent successfully for booking {booking.get('id')}")
            return True
        logger.error(f"Resend error {r.status_code}: {r.text}")
        return False
    except Exception as e:
        logger.error(f"Resend exception: {e}")
        return False


@api_router.get("/")
async def root():
    return {"message": "Michelle Hair Salon API"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    doc = booking.model_dump()
    email_ok = send_booking_email(doc)
    doc['email_sent'] = email_ok
    booking.email_sent = email_ok
    await db.bookings.insert_one(doc)
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


@api_router.get("/health")
async def health():
    resend_configured = bool(os.environ.get('RESEND_API_KEY', '').strip())
    return {"status": "ok", "email_configured": resend_configured}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
