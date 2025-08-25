import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, Prisma } from "../../../../../generated/prisma";

const prisma = new PrismaClient();
export async function GET(req: NextRequest) {
  const id = req.nextUrl.pathname.split("/").pop();
  if (!id) {
    return NextResponse.json(
      { message: "記事が見つかりませんでした" },
      { status: 404 },
    );
  }

  const article = await prisma.article.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      tags: true,
      author: true,
      icon: true,
    },
  });

  if (!article) {
    return NextResponse.json(
      { message: "記事が見つかりませんでした" },
      { status: 404 },
    );
  }

  return NextResponse.json(article, { status: 200 });
}

export async function PUT(req: NextRequest) {
  console.log("PUT called");

  const id = req.nextUrl.pathname.split("/").pop();
  if (!id) {
    return NextResponse.json(
      { message: "記事が見つかりませんでした" },
      { status: 404 },
    );
  }

  try {
    const body = await req.json();
    console.log("Update article with data:", body);

    // 既存の記事の存在確認
    const existingArticle = await prisma.article.findUnique({
      where: { id: Number(id) },
    });

    if (!existingArticle) {
      return NextResponse.json(
        { message: "記事が見つかりませんでした" },
        { status: 404 },
      );
    }

    // タグの関連付けを更新
    const updatedArticle = await prisma.article.update({
      where: { id: Number(id) },
      data: {
        title: body.title,
        body: body.body,
        published: body.published,
        publishedAt: body.publishedAt,
        modifiedAt: new Date(),
        tags: {
          set: [], // 既存のタグをクリア
          connect: body.tagIds.map((tagId: number) => ({ id: tagId })),
        },
      },
      include: {
        tags: true,
        author: true,
        icon: true,
      },
    });

    return NextResponse.json(updatedArticle, { status: 200 });
  } catch (error) {
    console.error("Error updating article:", error);
    return NextResponse.json(
      { message: "記事を更新できませんでした" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  console.log("DELETE called");
  const body = await req.json();
  console.log(body);

  try {
    const article = await prisma.article.delete({
      where: {
        id: Number(body.id),
      },
    });
  } catch (error) {
    console.error("Error deleting article:", error);
    return NextResponse.json(
      { message: "記事を削除できませんでした" },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "記事を削除しました" }, { status: 200 });
}
