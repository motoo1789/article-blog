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

  if(!article) {
    return NextResponse.json({ message: "記事が見つかりませんでした"}, { status: 404 });
  }

  return NextResponse.json(article, { status: 200 });
  
}

export async function DELETE(req: NextRequest) {

  console.log("DELETE called");
  const body = await req.json();
  console.log(body);

  try {
    const article = await prisma.article.delete({
      where: {
        id: Number(body.id),
      }
    })

  } catch (error) {
    console.error("Error deleting article:", error);
    return NextResponse.json({ message: "記事を削除できませんでした"}, { status: 500 });
  }
  
  return NextResponse.json({ message: "記事を削除しました"}, { status: 200 });
  
}