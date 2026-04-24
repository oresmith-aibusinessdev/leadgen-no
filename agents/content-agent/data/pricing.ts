export const pricingData = {
  varmepumpe: {
    luft_luft: {
      min: 15000,
      max: 35000,
      avg: 22000,
      enova_support: 0,
      cities: {
        oslo: { avg: 22000, premium_pct: 10 },
        bergen: { avg: 21000, premium_pct: 5 },
        stavanger: { avg: 21500, premium_pct: 7 },
        national: { avg: 20000, premium_pct: 0 },
      },
    },
    luft_vann: {
      min: 100000,
      max: 200000,
      avg: 130000,
      enova_support: 20000,
      cities: {
        oslo: { avg: 130000, premium_pct: 10 },
        bergen: { avg: 125000, premium_pct: 5 },
        stavanger: { avg: 127000, premium_pct: 7 },
        national: { avg: 120000, premium_pct: 0 },
      },
    },
  },
  takskifting: {
    min: 150000,
    max: 350000,
    avg: 220000,
    per_sqm: { min: 2000, max: 3500, avg: 2600 },
    cities: {
      oslo: { avg: 240000, premium_pct: 10 },
      bergen: { avg: 230000, premium_pct: 5 },
      stavanger: { avg: 235000, premium_pct: 7 },
      national: { avg: 220000, premium_pct: 0 },
    },
  },
}

export type Service = keyof typeof pricingData
export type City = "oslo" | "bergen" | "stavanger" | "national"
