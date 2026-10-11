import uuid
from datetime import datetime, timezone

from pydantic import BaseModel, Field, field_validator


class EnquiryCreate(BaseModel):
    """Tyre enquiry submitted from the site form. `website` is a honeypot — humans never fill it."""

    width: str
    aspect: str
    rim: str
    vehicle_make: str = ""
    preferred_brand: str = ""
    customer_name: str
    phone: str
    notes: str = ""
    website: str = ""

    @field_validator("width", "aspect", "rim", "customer_name", "phone")
    @classmethod
    def not_blank(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("cannot be blank")
        return v

    @field_validator("phone")
    @classmethod
    def phone_plausible(cls, v: str) -> str:
        if sum(ch.isdigit() for ch in v) < 7:
            raise ValueError("phone number looks too short")
        return v

    @field_validator("customer_name", "phone", "vehicle_make", "preferred_brand", "notes", "website", "width", "aspect", "rim")
    @classmethod
    def length_capped(cls, v: str) -> str:
        return v[:500]


class Enquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    width: str
    aspect: str
    rim: str
    vehicle_make: str = ""
    preferred_brand: str = ""
    customer_name: str
    phone: str
    notes: str = ""
    status: str = "new"
