// Real brand logo assets (public/brands/*.svg), stored locally — no runtime CDN dependency.
// These are the manufacturers' own trademarks, shown as nominative "brands we source"
// reference only; the shop claims no dealership or authorised-distributor status anywhere
// on the site. The WP guide tells the implementer to request official assets from each
// distributor before launch.
export const BRAND_LOGOS: Record<string, string> = {
  Michelin: "/brands/michelin.svg",
  Bridgestone: "/brands/bridgestone.svg",
  Pirelli: "/brands/pirelli.svg",
  Continental: "/brands/continental.svg",
  Hankook: "/brands/hankook.svg",
  Toyo: "/brands/toyo.svg",
  Falken: "/brands/falken.svg",
  BFGoodrich: "/brands/bfgoodrich.svg",
};

export const brandLogo = (name: string): string | undefined => BRAND_LOGOS[name];
