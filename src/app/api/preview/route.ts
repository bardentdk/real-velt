import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { isPreviewPathAllowed, previewFallbackPath } from "@/features/cms/preview";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const secret = requestUrl.searchParams.get("secret");
  const path = requestUrl.searchParams.get("path") ?? previewFallbackPath;

  if (!process.env.CMS_PREVIEW_SECRET || secret !== process.env.CMS_PREVIEW_SECRET) {
    return NextResponse.json({ error: "Unauthorized preview" }, { status: 401 });
  }

  if (!isPreviewPathAllowed(path)) {
    return NextResponse.json({ error: "Invalid preview path" }, { status: 400 });
  }

  const mode = await draftMode();
  mode.enable();

  return NextResponse.redirect(new URL(path, request.url));
}
