const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "",
    payload: "",
    signature: ""
  },
  miniapp: {
    version: "1",
    name: "DineDash",
    subtitle: "Future of Food",
    description: "Experience gastronomy from the year 3000. Order futuristic meals with quantum flavors, molecular ingredients, and instant delivery.",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/blue-icon.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "lifestyle",
    tags: ["food", "delivery", "ordering", "futuristic"],
    heroImageUrl: `${ROOT_URL}/blue-hero.png`,
    tagline: "Taste the Future — Order Quantum Cuisine",
    ogTitle: "DineDash — Future of Food Delivery",
    ogDescription: "Experience gastronomy from the year 3000. Molecular ingredients, quantum flavors, delivered in nanoseconds.",
    ogImageUrl: `${ROOT_URL}/blue-hero.png`,
  },
} as const;
