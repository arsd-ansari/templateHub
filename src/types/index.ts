export type FaqItem = {
  question: string;
  answer: string;
};

export type SearchResult = {
  type: "template" | "blog" | "category" | "tool";
  title: string;
  slug: string;
  description: string;
  href: string;
};

export type SortOption = "latest" | "popular";

export type Pagination = {
  page: number;
  pageSize: number;
};
