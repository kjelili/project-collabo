import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const searchQuerySchema = z.object({
  q: z.string().max(200).optional().default(""),
});

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("q") ?? "";
  const parse = searchQuerySchema.safeParse({ q: raw });

  if (!parse.success) {
    return NextResponse.json(
      { error: "Invalid query", details: parse.error.flatten() },
      { status: 400 }
    );
  }

  const { q } = parse.data;

  try {
    const messages = await prisma.message.findMany({
      where: q ? { content: { contains: q } } : undefined,
      take: 20,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ messages });
  } catch (e) {
    console.error("[search]", e);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
