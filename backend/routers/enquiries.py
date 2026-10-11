from datetime import timezone

from fastapi import APIRouter

from lib.db import db
from models.enquiry import Enquiry, EnquiryCreate

router = APIRouter()


def _normalise(doc: dict) -> dict:
    """Strip Mongo's _id and re-attach UTC on naive datetimes motor hands back."""
    clean = {k: v for k, v in doc.items() if k != "_id"}
    created = clean.get("created_at")
    if created is not None and created.tzinfo is None:
        clean["created_at"] = created.replace(tzinfo=timezone.utc)
    return clean


@router.post("/enquiries", response_model=Enquiry, status_code=201)
async def create_enquiry(input: EnquiryCreate) -> Enquiry:
    """Store a tyre enquiry. Honeypot: bots that fill the hidden `website` field get a
    success-shaped response but nothing is written."""
    enquiry = Enquiry(**input.model_dump(exclude={"website"}))
    if not input.website:
        await db.enquiries.insert_one(enquiry.model_dump())
    return enquiry


@router.get("/enquiries", response_model=list[Enquiry])
async def list_enquiries() -> list[Enquiry]:
    """Reference listing for the owner/demo. The WordPress build replaces this with the
    form plugin's mailbox — protect or remove this endpoint before any public launch."""
    docs = await db.enquiries.find().sort("created_at", -1).to_list(500)
    return [Enquiry(**_normalise(d)) for d in docs]
