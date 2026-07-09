import { getProductCombo } from "@/app/lib/productCombos";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    comboId: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { comboId } = await context.params;
  const combo = getProductCombo(comboId);

  return NextResponse.json(combo);
}