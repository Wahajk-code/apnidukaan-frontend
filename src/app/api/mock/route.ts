import { NextResponse } from "next/server";

import { marketplaceService } from "@/services/marketplace.service";

export async function GET() {
  const home = await marketplaceService.getHome();
  return NextResponse.json(home);
}
