export const SITE_CONFIG = {
  name: "MotorOilGuide",
  description:
    "Find the exact motor oil viscosity, oil capacity, filter part number, and drain plug torque for your vehicle.",
  url: "https://motor-oil-guide.pages.dev",
  amazonTag: "YOURTAG-20",
  contactEmail: "contact@motoroilguide.com",
};

export function getAmazonSearchUrl(query: string): string {
  const encodedQuery = encodeURIComponent(query);
  return `https://www.amazon.com/s?k=${encodedQuery}&tag=${SITE_CONFIG.amazonTag}`;
}
