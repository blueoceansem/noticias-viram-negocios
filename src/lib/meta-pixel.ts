export const META_PIXEL_ID = "2176218836260765";

declare global {
  interface Window {
    fbq?: (command: "trackSingle", pixelId: string, event: "Lead") => void;
  }
}

export function trackSignupLead() {
  window.fbq?.("trackSingle", META_PIXEL_ID, "Lead");
}
