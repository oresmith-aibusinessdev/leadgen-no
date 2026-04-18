export const pricingData = {
  varmepumpe: {
    luft_luft: {
      min: 15000,
      max: 28000,
      avg: 20000,
      enova_support: 10000,
      cities: {
        oslo: { avg: 22000, premium_pct: 10 },
        bergen: { avg: 21000, premium_pct: 5 },
        stavanger: { avg: 21500, premium_pct: 7 },
        national: { avg: 20000, premium_pct: 0 },
      },
    },
    luft_vann: {
      min: 90000,
      max: 170000,
      avg: 120000,
      enova_support: 40000,
      cities: {
        oslo: { avg: 130000, premium_pct: 10 },
        bergen: { avg: 125000, premium_pct: 5 },
        stavanger: { avg: 127000, premium_pct: 7 },
        national: { avg: 120000, premium_pct: 0 },
      },
    },
  },
  takskifting: {
    min: 45000,
    max: 80000,
    avg: 60000,
    per_sqm: { min: 1700, max: 3500, avg: 2300 },
    cities: {
      oslo: { avg: 65000, premium_pct: 10 },
      bergen: { avg: 62000, premium_pct: 5 },
      stavanger: { avg: 63000, premium_pct: 7 },
      national: { avg: 60000, premium_pct: 0 },
    },
  },
}

export type Service = keyof typeof pricingData
export type City = "oslo" | "bergen" | "stavanger" | "national"
