const id = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
export const publisher =
  /^ca-pub-\d{16}$/.test(id) && !id.endsWith("0000000000000000") ? id : "";
const ga = process.env.NEXT_PUBLIC_GA_ID || "";
export const analytics = /^G-[A-Z0-9]{6,20}$/.test(ga) ? ga : "";

function unit(value = "") {
  return publisher &&
    process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.startsWith("https://") &&
    process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
    /^\d{10}$/.test(value) &&
    value !== "0000000000"
    ? value
    : "";
}
export const slots = {
  guides: unit(process.env.NEXT_PUBLIC_GUIDE_AD_SLOT),
  articles: unit(process.env.NEXT_PUBLIC_ARTICLE_AD_SLOT),
};
