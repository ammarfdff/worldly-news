export type Article = {
  id: string; title: string; slug: string; summary: string; body: string;
  category: string; region: string; language: string; image_url: string | null;
  source_name: string | null; source_url: string | null; author_id: string;
  status: "pending" | "published" | "rejected"; created_at: string;
};
