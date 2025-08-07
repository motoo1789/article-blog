import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, Prisma } from "../../../../generated/prisma";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

// 記事作成
export async function createArticle(req: NextRequest) {
  try {
    console.log("createArticle called");
    const { title, body, tagIds, iconId, authorId, published, publishedAt } =
      await req.json();

    if (!title || !body || !tagIds || !iconId || !authorId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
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
    return NextResponse.json(
      { error: "Failed to create article" },
      { status: 500 },
    );
  }
}

export async function getArticles(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query");
  const splitedQuery = query?.split(" ").filter((word) => word.trim() !== "");

  console.log("🔍 Search Query:", query);
  console.log("📝 Split Query:", splitedQuery);

  let whereCondition: Prisma.ArticleWhereInput = {
    published: true,
  };

  // 検索クエリがある場合、OR条件を追加
  if (splitedQuery && splitedQuery.length > 0) {
    whereCondition.OR = splitedQuery.map((word) => ({
      OR: [
        {
          title: {
            contains: word,
            mode: "insensitive" as const,
          },
        },
        {
          body: {
            contains: word,
            mode: "insensitive" as const,
          },
        },
        {
          tags: {
            some: {
              name: {
                contains: word,
                mode: "insensitive" as const,
              },
            },
          },
        },
      ],
    }));
  }

  const option = {
    include: {
      tags: true,
      icon: true,
      author: true,
    },
    where: whereCondition,
    orderBy: {
      publishedAt: "desc" as const,
    },
  };
  

  console.log("🗂️ Where Condition:", JSON.stringify(whereCondition, null, 2));

  try {
    const articles = await prisma.article.findMany(option);
    console.log(`📊 Found ${articles.length} articles`);

    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching articles:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  return getArticles(req);
}

export async function POST(req: NextRequest) {
  console.log("POST called");
  return createArticle(req);
}
