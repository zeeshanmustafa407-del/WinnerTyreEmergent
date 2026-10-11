from pydantic import BaseModel


class Service(BaseModel):
    slug: str
    name_en: str
    name_ar: str
    desc_en: str
    desc_ar: str
    image: str = ""


class Brand(BaseModel):
    name: str
    origin_en: str
    origin_ar: str
    tier_en: str
    tier_ar: str
    desc_en: str
    desc_ar: str


class Review(BaseModel):
    rating: int
    text: str
    date_text: str
    source: str = "Google"


class FaqItem(BaseModel):
    q_en: str
    q_ar: str
    a_en: str
    a_ar: str


class BusinessInfo(BaseModel):
    name_en: str
    name_ar: str
    phone: str
    phone_href: str
    whatsapp: str
    email: str
    address_en: str
    address_ar: str
    area_en: str
    area_ar: str
    hours_en: str
    hours_ar: str
    maps_url: str
    maps_embed: str
    gbp_url: str
    rating: float
    review_count: int


class SiteContent(BaseModel):
    services: list[Service]
    brands: list[Brand]
    reviews: list[Review]
    faqs: list[FaqItem]
    business: BusinessInfo
