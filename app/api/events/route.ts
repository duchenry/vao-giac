import { createSupabaseAdmin } from "@/app/lib/supabaseAdmin";
import { NextResponse } from "next/server";

type EventRequestBody = {
  anonymousId?: string;
  eventName?: string;
  resultId?: string;
  comboId?: string;
  productId?: string;
  metadata?: Record<string, unknown>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EventRequestBody;

    const eventName = body.eventName?.trim();

    if (!eventName) {
      return NextResponse.json(
        {
          error: "Missing eventName.",
        },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdmin();

    const { error } = await supabase.from("events").insert({
      anonymous_id: body.anonymousId ?? null,
      event_name: eventName,
      result_id: body.resultId ?? null,
      combo_id: body.comboId ?? null,
      product_id: body.productId ?? null,
      metadata: body.metadata ?? {},
    });

    if (error) {
      console.error("Event insert error:", error);

      return NextResponse.json(
        {
          error: "Cannot save event.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
    });
  } catch (error) {
    console.error("Event API error:", error);

    return NextResponse.json(
      {
        error: "Có lỗi xảy ra.",
      },
      { status: 500 }
    );
  }
}