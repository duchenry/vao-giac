import { normalizeContact, validateContact } from "@/app/lib/contactValidation";
import { createSupabaseAdmin } from "@/app/lib/supabaseAdmin";
import { NextResponse } from "next/server";

type LeadRequestBody = {
  anonymousId?: string;
  contact?: string;
  resultId?: string;
  comboId?: string;
  answers?: Record<string, unknown>;
};

function getOtherText(answers: Record<string, unknown>) {
  const value = answers.mainProblemOther;

  if (typeof value !== "string") return null;

  const cleanValue = value.trim();

  return cleanValue.length > 0 ? cleanValue : null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadRequestBody;

    const cleanContact = body.contact?.trim() ?? "";
    const validation = validateContact(cleanContact);

    if (!validation.valid || !validation.type) {
      return NextResponse.json(
        {
          error: validation.message ?? "Thông tin liên hệ chưa hợp lệ.",
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const answers = body.answers ?? {};
    const resultId = body.resultId ?? null;
    const comboId = body.comboId ?? null;
    const anonymousId = body.anonymousId ?? null;
    const normalizedContact = normalizeContact(cleanContact, validation.type);

    const supabase = createSupabaseAdmin();

    const { data: lead, error: leadError } = await supabase
      .from("leads")
      .upsert(
        {
          anonymous_id: anonymousId,
          normalized_contact: normalizedContact,
          contact: cleanContact,
          contact_type: validation.type,
          result_id: resultId,
          combo_id: comboId,
          updated_at: now,
        },
        {
          onConflict: "normalized_contact",
        }
      )
      .select("id")
      .single();

    if (leadError || !lead) {
      console.error("Lead upsert error:", leadError);

      return NextResponse.json(
        {
          error: "Không thể lưu thông tin liên hệ.",
        },
        { status: 500 }
      );
    }

    const { error: submissionError } = await supabase
      .from("sleep_check_submissions")
      .upsert(
        {
          lead_id: lead.id,
          anonymous_id: anonymousId,
          answers,
          result_id: resultId,
          combo_id: comboId,
          other_text: getOtherText(answers),
          updated_at: now,
        },
        {
          onConflict: "lead_id",
        }
      );

    if (submissionError) {
      console.error("Submission upsert error:", submissionError);
    }

    await supabase.from("events").insert({
      anonymous_id: anonymousId,
      event_name: "lead_submitted",
      result_id: resultId,
      combo_id: comboId,
      metadata: {
        contactType: validation.type,
        leadId: lead.id,
      },
    });

    return NextResponse.json({
      ok: true,
      leadId: lead.id,
    });
  } catch (error) {
    console.error("Lead API error:", error);

    return NextResponse.json(
      {
        error: "Có lỗi xảy ra khi lưu thông tin.",
      },
      { status: 500 }
    );
  }
}