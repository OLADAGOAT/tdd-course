export type Post = {
  id: number;
  title: string;
  body: string;
  authorId: number;
  tags: string[];
  createdAt: string;
};

export type CreatePostInput = {
  title: string;
  body: string;
  authorId: number;
  tags?: string[];
};

let nextId = 1;

export function createPost(input: CreatePostInput): Post {
  throw new Error("not implemented");
}

export function getPostsByAuthor(
  posts: Post[],
  authorId: number
): Post[] {
  throw new Error("not implemented");
}

export function countPostsByAuthor(
  posts: Post[],
  authorId: number
): number {
  throw new Error("not implemented");
}