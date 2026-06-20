import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { isPreviewPathAllowed } from "@/features/cms/preview";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const path = requestUrl.searchParams.get("path") ?? "/";
  const redirectPath = isPreviewPathAllowed(path) ? path : "/";
  const mode = await draftMode();

  mode.disable();

  return NextResponse.redirect(new URL(redirectPath, request.url));
}
