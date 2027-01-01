/**
 * Einzige Bild-Tauschstelle.
 * Dateien liegen unter public/photos/. Pfade hier ändern, wenn neue Aufnahmen vorliegen.
 */
export const images = {
  duoJetty: "/photos/01-duo-cream-and-grey-jetty.jpg",
  scarfCloseup: "/photos/02-herringbone-scarf-closeup.jpg",
  brownJacketRiver: "/photos/03-brown-cropped-jacket-river.jpg",
  olivePortrait: "/photos/04-brown-jacket-olive-skirt-portrait.jpg",
  oliveJetty: "/photos/05-brown-jacket-olive-skirt-jetty.jpg",
  oliveMotion: "/photos/06-olive-pleated-skirt-motion.jpg",
  greyJacketRed: "/photos/07-grey-jacket-red-leather-skirt.jpg",
  greySweater: "/photos/08-grey-cropped-sweater-scarf.jpg",
  scarfCap: "/photos/09-herringbone-scarf-cap-river.jpg",
  shawlRaised: "/photos/10-herringbone-shawl-arms-raised.jpg",
} as const;

export type ImageKey = keyof typeof images;
