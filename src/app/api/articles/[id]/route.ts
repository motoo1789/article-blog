import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, Prisma } from "../../../../../generated/prisma";

const prisma = new PrismaClient();
export async function GET(req: NextRequest) {

  const id = req.nextUrl.pathname.split('/').pop();
  if(!id) {
    return NextResponse.json({ message: "記事が見つかりませんでした"}, { status: 404 });
  }

  const article = await prisma.article.findUnique({
    where: {
      id: Number(id),
    }
  })
console.log(article);
  if(!article) {
    return NextResponse.json({ message: "記事が見つかりませんでした"}, { status: 404 });
  }

  return NextResponse.json(article, { status: 200 });
  
}
