// app/api/projects/route.ts
import { NextRequest } from 'next/server'
import { supabaseServer } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic' // evita cache no GET

export async function GET() {
  const supabase = supabaseServer()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return new Response(error.message, { status: 500 })
  return Response.json(data)
}

export async function POST(req: NextRequest) {
  const { name } = await req.json().catch(() => ({}))
  if (!name || typeof name !== 'string') {
    return new Response('name required', { status: 400 })
  }

  const supabase = supabaseServer()
  const { data, error } = await supabase
    .from('projects')
    .insert({ name })
    .select()
    .single()

  if (error) return new Response(error.message, { status: 500 })
  return Response.json(data, { status: 201 })
}
