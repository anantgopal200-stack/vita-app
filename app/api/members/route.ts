import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  try {
    const body = await request.json();

    const { full_name, phone_number, company_role, referred_by } = body;

    // Log payload to help debug column mismatches
    console.log(`[${requestId}] Incoming /api/members payload:`, {
      full_name,
      phone_number,
      company_role,
      referred_by,
    });

    const { data, error } = await supabase
      .from("members")
      .insert([
        {
          full_name,
          phone_number,
          company_role,
          referred_by,
          application_status: "waitlisted",
        },
      ])
      .select();

    if (error) {
      console.error(`[${requestId}] Supabase insert error (members):`, error);
      return NextResponse.json(
        {
          requestId,
          error: error.message,
          details: error,
        },
        { status: 400 }
      );
    }

    console.log(`[${requestId}] Supabase insert success (members):`, data);

    return NextResponse.json(
      {
        requestId,
        data,
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error(`[${requestId}] Unexpected error in /api/members:`, err);

    return NextResponse.json(
      {
        requestId,
        error: "Unexpected error while creating member",
        details: String(err),
      },
      { status: 500 }
    );
  }
}

