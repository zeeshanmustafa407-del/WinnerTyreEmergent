// Hand-written mirrors of the backend's Pydantic models — nothing infers across the
// HTTP boundary, so this file is kept in sync with backend/models/ by hand.
//   backend/models/enquiry.py  → EnquiryCreate / Enquiry
//   backend/models/content.py  → Service / Brand / Review / FaqItem / BusinessInfo / SiteContent

export interface EnquiryCreate {
  width: string;
  aspect: string;
  rim: string;
  vehicle_make: string;
  preferred_brand: string;
  customer_name: string;
  phone: string;
  notes: string;
  website: string; // honeypot — stays empty for humans
}

export interface Enquiry {
  id: string;
  created_at: string;
  width: string;
  aspect: string;
  rim: string;
  vehicle_make: string;
  preferred_brand: string;
  customer_name: string;
  phone: string;
  notes: string;
  status: string;
}

export interface Service {
  slug: string;
  name_en: string;
  name_ar: string;
  desc_en: string;
  desc_ar: string;
  image: string;
}

export interface Brand {
  name: string;
  origin_en: string;
  origin_ar: string;
  tier_en: string;
  tier_ar: string;
  desc_en: string;
  desc_ar: string;
}

export interface Review {
  rating: number;
  text: string;
  date_text: string;
  source: string;
}

export interface FaqItem {
  q_en: string;
  q_ar: string;
  a_en: string;
  a_ar: string;
}

export interface BusinessInfo {
  name_en: string;
  name_ar: string;
  phone: string;
  phone_href: string;
  whatsapp: string;
  email: string;
  address_en: string;
  address_ar: string;
  area_en: string;
  area_ar: string;
  hours_en: string;
  hours_ar: string;
  maps_url: string;
  maps_embed: string;
  gbp_url: string;
  rating: number;
  review_count: number;
}

export interface SiteContent {
  services: Service[];
  brands: Brand[];
  reviews: Review[];
  faqs: FaqItem[];
  business: BusinessInfo;
}
