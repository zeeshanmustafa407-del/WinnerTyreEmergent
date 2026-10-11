// Verified business constants + shared image assets.
// Contact data comes from the shop's Google Business Profile (share.google/m4PVVpn9qT9WdhmrT).
// Photography is licensed placeholder imagery — the guide (/wp-guide) lists exactly which
// images the owner must replace with authentic workshop photos before launch.

export const TEL_HREF = "tel:+97455148736";
export const PHONE_DISPLAY = "+974 5514 8736";
export const WA_NUMBER = "97455148736";
export const waHref = (text?: string) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=25.190888,51.435371";
export const MAPS_EMBED = "https://www.google.com/maps?q=25.190888,51.435371&z=15&output=embed";
export const GBP_URL = "https://share.google/m4PVVpn9qT9WdhmrT";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  hero: u("photo-1616788902258-138db56fe7e5", 2000),
  fitting: u("photo-1599082267768-4815b2ea6bd2"),
  bays: u("photo-1727893119356-1702fe921cf9"),
  wheel: u("photo-1542377281-73d08e3a10aa"),
  tread: u("photo-1585252522525-4f9ad48a24ea"),
  balancer: u("photo-1676018366904-c083ed678e60"),
  wrench: u("photo-1702146713922-613313be011d"),
  undercar: u("photo-1643701079732-3b1c7a797e3d"),
  stack: u("photo-1613214036979-1c6a7e0cf677"),
  stack4: u("photo-1571335746824-742511d49bce"),
  stackLot: u("photo-1527266258038-6ae3e089a609"),
  pile: u("photo-1578844251758-2f71da64c96f"),
  dohaNight: u("photo-1561293739-6b05bda362d5", 1600),
  dohaMoon: u("photo-1683194247996-43897678c94c", 1600),
} as const;

// Common passenger-vehicle sizes stocked/ordered by tyre shops in Qatar.
export const WIDTHS = [
  "155", "165", "175", "185", "195", "205", "215", "225", "235",
  "245", "255", "265", "275", "285", "295", "305", "315", "325",
];
export const ASPECTS = ["25", "30", "35", "40", "45", "50", "55", "60", "65", "70", "75", "80"];
export const RIMS = ["13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24"];
