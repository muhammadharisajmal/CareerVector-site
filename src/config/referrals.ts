// Server only. An approved partner may supply a query string for a listed resource.
// Keep the provider, path and original query intact and never create a redirect endpoint.
export function referral(
  slug: string,
  original: string,
  config = process.env.RESOURCE_REFERRALS,
) {
  if (!config) return null;
  try {
    const entries = JSON.parse(config);
    if (!Object.prototype.hasOwnProperty.call(entries, slug)) return null;
    const entry = entries[slug];
    if (typeof entry !== "string") return null;
    const source = new URL(original);
    const target = new URL(entry);
    if (
      target.protocol !== "https:" ||
      target.origin !== source.origin ||
      target.pathname !== source.pathname ||
      target.username ||
      target.password ||
      target.hash !== source.hash ||
      !target.search ||
      source.search === target.search
    )
      return null;
    for (const [key, value] of source.searchParams) {
      if (target.searchParams.get(key) !== value) return null;
    }
    return target.href;
  } catch {
    return null;
  }
}
