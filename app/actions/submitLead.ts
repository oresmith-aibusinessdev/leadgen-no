"use server"

import { supabase } from "@/lib/supabase"

export type LeadFormData = {
  name: string
  address: string
  phone: string
  service: string
  pump_type?: string
  slug: string
  keyword: string
}

export async function submitLead(data: LeadFormData): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from("leads").insert({
    name: data.name,
    address: data.address,
    phone: data.phone,
    service: data.service,
    pump_type: data.pump_type ?? null,
    slug: data.slug,
    keyword: data.keyword,
    created_at: new Date().toISOString(),
  })

  if (error) return { ok: false, error: error.message }
  return { ok: true }
}
