import { NextResponse } from "next/server"
import { getAllProperties } from "@/lib/properties-data"

export async function GET() {
  const biens = getAllProperties().map(bien => ({
    id: bien.id,
    title: bien.title,
    coordinates: bien.coordinates,
    location: bien.location
  }))
  return NextResponse.json(biens)
} 