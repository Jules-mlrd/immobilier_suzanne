"use client"

import { useScrollTop } from "@/hooks/use-scroll-top"

export default function ScrollToTop() {
  // Ce hook gère le défilement vers le haut lors des changements de route
  useScrollTop()

  // Ce composant ne rend rien visuellement
  return null
}
