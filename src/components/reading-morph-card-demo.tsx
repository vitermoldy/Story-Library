"use client"

import ReadingMorphCard, { type ReadingScene } from "@/components/ui/reading-morph-card"

// The prompt's scenes, served from public/scenes/ instead of the author's CDN.
// Alt texts are the component's own.
const SCENES: ReadingScene[] = [
  { src: "scene-1.webp", alt: "A lone traveller on a wet shore before a canyon filled with glowing ember fog" },
  { src: "scene-2.webp", alt: "A lantern-bearer crossing a stone causeway over a sea of fog at dusk" },
  { src: "scene-3.webp", alt: "A small boat on a black lake under a sunken stone arch lit by ember mist" },
  { src: "scene-4.webp", alt: "A trail of lanterns across drifts of ash toward a ruined lighthouse" },
  { src: "scene-5.webp", alt: "Shafts of ember light falling into a vast sea cave" },
].map((s) => ({ ...s, src: import.meta.env.BASE_URL + "scenes/" + s.src }))

// Fills the viewport (up to 1200 px) and centres the card. In a short preview
// frame the card gives up height, never width, so nothing scrolls.
export default function Demo() {
  return (
    <div
      style={{
        height: "min(100svh, 1200px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "36px 16px",
        overflow: "hidden",
      }}
    >
      {/* fontHref null: Geist comes from @fontsource-variable/geist (see index.css). */}
      <ReadingMorphCard height="min(544px, calc(100svh - 72px))" scenes={SCENES} fontHref={null} />
    </div>
  )
}
