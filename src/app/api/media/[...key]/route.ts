import { NextResponse } from "next/server";
import { getFromS3 } from "@/lib/s3";

export async function GET(
  _req: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  try {
    const { key } = await context.params;
    const objectKey = key.join("/");
    if (!objectKey || objectKey.includes("..")) {
      return NextResponse.json({ error: "Invalid key" }, { status: 400 });
    }

    const res = await getFromS3(objectKey);
    if (!res.Body) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const bytes = await res.Body.transformToByteArray();
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": res.ContentType || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("S3 fetch error:", err);
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }
}
