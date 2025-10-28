import { createClient } from "@/lib/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    const minSalary = searchParams.get("minSalary")
    const maxSalary = searchParams.get("maxSalary")
    const search = searchParams.get("search")

    let query = supabase.from("jobs").select("*")

    if (minSalary) {
      query = query.gte("salary_min", Number.parseInt(minSalary))
    }

    if (maxSalary) {
      query = query.lte("salary_max", Number.parseInt(maxSalary))
    }

    if (search) {
      query = query.or(
        `title.ilike.%${search}%,company.ilike.%${search}%,location.ilike.%${search}%`
      )
    }

const { data, error } = await query.order("created_at", {
  ascending: false,
})

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
