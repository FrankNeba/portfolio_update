import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { ensureSchema, getPool } from "@/lib/db";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const commentId = Number(id);
    const body = await req.json();
    if (!Number.isInteger(commentId) || typeof body?.approved !== "boolean") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query(`UPDATE blog_comments SET approved = $1 WHERE id = $2`, [
      body.approved,
      commentId,
    ]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin comment PATCH error:", err);
    return NextResponse.json({ error: "Failed to update comment" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const commentId = Number(id);
    if (!Number.isInteger(commentId)) {
      return NextResponse.json({ error: "Invalid comment id" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query(`DELETE FROM blog_comments WHERE id = $1`, [commentId]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin comment DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete comment" }, { status: 500 });
  }
}
