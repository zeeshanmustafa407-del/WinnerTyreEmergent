from fastapi import APIRouter

from lib.db import db
from lib.seed_data import SEED_BRANDS, SEED_BUSINESS, SEED_FAQS, SEED_REVIEWS, SEED_SERVICES
from models.content import Brand, BusinessInfo, FaqItem, Review, Service, SiteContent

router = APIRouter()


async def _load(collection: str, model, fallback: list[dict]) -> list:
    """Read a content collection; if Mongo is empty (or unreachable) fall back to the seed copy."""
    try:
        docs = await db[collection].find().to_list(200)
    except Exception:
        docs = []
    if not docs:
        return [model(**item) for item in fallback]
    return [model(**{k: v for k, v in doc.items() if k != "_id"}) for doc in docs]


async def _business() -> BusinessInfo:
    try:
        doc = await db.business.find_one({"key": "main"})
    except Exception:
        doc = None
    data = {k: v for k, v in (doc or {}).items() if k not in ("_id", "key")}
    return BusinessInfo(**{**SEED_BUSINESS, **data})


@router.get("/content", response_model=SiteContent)
async def get_site_content() -> SiteContent:
    services = await _load("services", Service, SEED_SERVICES)
    brands = await _load("brands", Brand, SEED_BRANDS)
    reviews = await _load("reviews", Review, SEED_REVIEWS)
    faqs = await _load("faqs", FaqItem, SEED_FAQS)
    business = await _business()
    return SiteContent(services=services, brands=brands, reviews=reviews, faqs=faqs, business=business)
