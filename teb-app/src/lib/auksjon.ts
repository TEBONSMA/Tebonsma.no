// The auction, with innsalg and utkjøp at the julebord, is its own app at auksjon.tebonsma.no
export const AUKSJON_URL = 'https://auksjon.tebonsma.no'

export const auctionLink = (id: string) => `${AUKSJON_URL}/auksjon/${encodeURIComponent(id)}`
