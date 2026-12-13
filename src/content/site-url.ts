export const siteUrl = new URL(
  process.env.SOM_SITE_URL || "https://www.soundsofmorocco.com",
);

/**
 * Social previews need an image from the deployment being shared. Until the
 * public domain moves here, it serves the Coming Soon site's card instead.
 */
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const socialImageBase = deploymentHost ? new URL(`https://${deploymentHost}`) : siteUrl;
