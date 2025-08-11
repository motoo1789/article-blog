export interface ArticlesUser {
  id: number;
  name: string;
}

export interface Tag {
  id: number;
  name: string;
  color: string;
}

export interface Icon {
  id: number;
  name: string;
  url: string;
}

export interface ArticleSummary {
  id: number;
  title: string;
  body: string;
  like: number;
  tags: Tag[];
  author: ArticlesUser;
  iconUrl: string;
  publishedAt: string;
}

export interface Article {
  id: number;
  title: string;
  body: string;
  content?: string;
  published: boolean;
  publishedAt: string;
  like?: number;
  tags?: Tag[];
  author?: ArticlesUser;
  icon?: Icon;
}