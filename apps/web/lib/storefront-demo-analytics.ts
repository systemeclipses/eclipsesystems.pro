/** Measure an explicit public marketing demo link without tracking shop/account activity. */
export function storefrontDemoOpen(path: string, origin: string, href: string, demo?: string) {
  if (demo !== "storefront" || !/^\/(plans\/storefront|demos)\/?$/.test(path)) return false;
  try {
    const target = new URL(href, origin);
    return target.origin === new URL(origin).origin && target.pathname === "/shop" && !target.search && !target.hash && !target.username && !target.password;
  } catch {
    return false;
  }
}
