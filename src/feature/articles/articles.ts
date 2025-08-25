import axios from "axios";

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

export async function postArticle(articleData: any) {
  console.log("postArticle called with formData:");
  try {
    const response = await fetch("/api/articles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(articleData),
    });

    if (response.ok) {
      console.log("Article posted successfully");
      const result = await response.json();
      return result;
    } else {
      console.error("Failed to post article:", response.status);
      const error = await response.json();
      console.error("Error details:", error);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
}

export async function updateArticle(id: string, articleData: any) {
  console.log("updateArticle called with id:", id, "and data:", articleData);
  try {
    const response = await fetch(`/api/articles/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(articleData),
    });

    if (response.ok) {
      console.log("Article updated successfully");
      const result = await response.json();
      return result;
    } else {
      console.error("Failed to update article:", response.status);
      const error = await response.json();
      console.error("Error details:", error);
      throw new Error(
        `Failed to update article: ${error.message || "Unknown error"}`,
      );
    }
  } catch (error) {
    console.error("Network error:", error);
    throw error;
  }
}

export async function getArticle(id: string) {
  console.log("getArticle called with id:", id);

  // idが数字かどうかをバリデーション
  if (!id || !/^\d+$/.test(id)) {
    console.error("Invalid article id:", id);
    return null;
  }

  try {
    const response = await axios.get(`${API_BASE_URL}/api/articles/${id}`);
    // axiosは2xx以外のステータスで自動的に例外を投げるため、手動チェック不要
    const article = response.data;

    return article;
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}

export async function deleteArticle(id: string | null) {
  console.log("deleteArticle called with id:", id);

  // idが数字かどうかをバリデーション
  if (!id || !/^\d+$/.test(id)) {
    console.error("Invalid article id:", id);
    return null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/articles/${id}`, {
      method: "DELETE",
      body: JSON.stringify({ id: id }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch article");
    }
    const article = await response.json();
    return article.message;
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}
