"""Idempotent seed — run from /app/backend:  python seed.py

Content collections (services/brands/reviews/faqs/business) are refreshed wholesale.
Enquiries are preserved: two samples are inserted only when the collection is empty.
"""

import asyncio
from datetime import datetime, timezone

from lib.db import db, ensure_indexes
from lib.seed_data import SEED_BRANDS, SEED_BUSINESS, SEED_FAQS, SEED_REVIEWS, SEED_SERVICES


async def main() -> None:
    await db.services.delete_many({})
    if SEED_SERVICES:
        await db.services.insert_many([dict(s) for s in SEED_SERVICES])

    await db.brands.delete_many({})
    if SEED_BRANDS:
        await db.brands.insert_many([dict(b) for b in SEED_BRANDS])

    await db.reviews.delete_many({})
    if SEED_REVIEWS:
        await db.reviews.insert_many([dict(r) for r in SEED_REVIEWS])

    await db.faqs.delete_many({})
    if SEED_FAQS:
        await db.faqs.insert_many([dict(f) for f in SEED_FAQS])

    await db.business.update_one({"key": "main"}, {"$set": {**SEED_BUSINESS, "key": "main"}}, upsert=True)

    if await db.enquiries.count_documents({}) == 0:
        now = datetime.now(timezone.utc)
        await db.enquiries.insert_many(
            [
                {
                    "id": "demo-enquiry-1",
                    "created_at": now,
                    "width": "275",
                    "aspect": "60",
                    "rim": "20",
                    "vehicle_make": "Toyota Land Cruiser",
                    "preferred_brand": "Bridgestone",
                    "customer_name": "Fleet demo — Al Rayyan",
                    "phone": "+974 5514 8736",
                    "notes": "4 tyres, fitting at the workshop.",
                    "status": "new",
                },
                {
                    "id": "demo-enquiry-2",
                    "created_at": now,
                    "width": "205",
                    "aspect": "55",
                    "rim": "16",
                    "vehicle_make": "Honda Accord",
                    "preferred_brand": "",
                    "customer_name": "Walk-in demo",
                    "phone": "+974 5514 8736",
                    "notes": "Asked for two tyres and balancing.",
                    "status": "new",
                },
            ]
        )

    await ensure_indexes()
    print("seed complete: services, brands, reviews, faqs, business; enquiries preserved")


if __name__ == "__main__":
    asyncio.run(main())
