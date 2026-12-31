const id = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
export const publisher =
  /^ca-pub-\d{16}$/.test(id) && !id.endsWith("0000000000000000") ? id : "";
const ga = process.env.NEXT_PUBLIC_GA_ID || "";
export const analytics = /^G-[A-Z0-9]{6,20}$/.test(ga) ? ga : "";
const unit = process.env.NEXT_PUBLIC_GUIDE_AD_SLOT || "";
export const adSlot =
  publisher &&
  process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.startsWith("https://") &&
  /^\d{10}$/.test(unit) &&
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true"
    ? unit
    : "";
