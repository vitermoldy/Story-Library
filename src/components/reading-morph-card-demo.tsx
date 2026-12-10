"use client"

import ReadingMorphCard, { type ReadingScene } from "@/components/ui/reading-morph-card"

// The prompt's scenes, served from public/scenes/ instead of the author's CDN.
// Alt texts are the component's own.
const SCENES: ReadingScene[] = [
  { src: "scene-1.webp", alt: "A lone traveller on a wet shore before a canyon filled with glowing ember fog" },
  { src: "scene-2.webp", alt: "A lantern-bearer crossing a stone causeway over a sea of fog at dusk" },
