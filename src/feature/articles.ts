import { PrismaClient } from "../../../generated/prisma";

const prisma = new PrismaClient();

const API_BASE_URL =
  (typeof window !== "undefined" ? "" : process.env.NEXT_PUBLIC_API_URL) ||
  "http://localhost:3000";

export async function getArticles(query?: string) {
  try {
    const queryParam = query ? `?query=${encodeURIComponent(query)}` : "";
    const response = await fetch(`${API_BASE_URL}/api/articles${queryParam}`);

    if (!response.ok) {
      throw new Error("Failed to fetch articles");
    }

    const dbArticles = await response.json();
    // console.log(dbArticles);
    const responseArticles = dbArticles.map((article: any) => ({
      id: article.id,
      title: article.title,
      body: article.body,
      like: article.like,
      iconUrl: article.icon.url,
      tags: article.tags.map((tag: any) => ({
        id: tag.id,
        name: tag.name,
        color: tag.color,
      })),
      author: {
        id: article.author.id,
        name: article.author.name,
      },
      publishedAt: article.publishedAt,
    }));

    return responseArticles;
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw error;
  }
}
