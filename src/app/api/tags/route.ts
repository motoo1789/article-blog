import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, Prisma } from "../../../../generated/prisma";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export async function GET(req: NextRequest) {
  const tags = await prisma.tag.findMany();
  return NextResponse.json(tags, { status: 200 });
}