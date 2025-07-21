import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "../../../../generated/prisma";

const prisma = new PrismaClient();

// 記事作成
export async function createArticle(req: NextRequest) {
  try {
    const { title, body, tagIds, iconId, authorId, published, publishedAt } =
      await req.json();

    if (!title || !body || !tagIds|| !iconId || !authorId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const article = await prisma.article.create({
      data: {
        title,
        body,
        iconId,
        authorId,
        published,
        publishedAt: publishedAt ? new Date(publishedAt) : new Date(),
        tags: {
          connect: tagIds.map((tagId: number) => ({ id: tagId })),
        },
      },  
      include: {
        tags: true,
        author: true,
        icon: true,
      },
    });

    return NextResponse.json(article, { status: 201 });
  } catch (error) {
    console.error("Error creating article:", error);
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}

export async function getArticles() {
  try {
    const articles = await prisma.article.findMany({
      include: {
        tags: true,
        icon: true,
        author: true
      },
      orderBy: {
        publishedAt: 'desc'
      }
    })

    return NextResponse.json(articles, {status: 200})
  } catch (error) {
    console.error("Error fetching articles:", error);
    return NextResponse.json({ error: "Failed to fetch articles" }, { status: 500 });
  }
}

export async function GET() {
  return getArticles();
}