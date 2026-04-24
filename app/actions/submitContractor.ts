"use server"

import { supabase } from "@/lib/supabase"

export type ContractorFormData = {
  name: string
  company: string
  phone: string
  email: string
  cities: string
  services: string
}

export async function submitContractor(data: ContractorFormData): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from("contractor_signups").insert({
    name: data.name,
    company: data.company,
    phone: data.phone,
    email: data.email,
    cities: data.cities,
    services: data.services,
    created_at: new Date().toISOString(),
  })

  if (error) return { ok: false, error: error.message }
  return { ok: true }
}
