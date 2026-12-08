import { describe, it, expect } from "vitest";

import {
  createPost,
  getPostsByAuthor,
  countPostsByAuthor,
} from "../src/posts.js";

describe("createPost", () => {
  it("creates a post with the correct properties", () => {
    const post = createPost({
      title: "First Post",
      body: "Hello world",
      authorId: 1,
    });

    expect(post).toMatchObject({
      title: "First Post",
      body: "Hello world",
      authorId: 1,
    });

    expect(post.id).toBeDefined();
    expect(post.createdAt).toBeDefined();
  });

  it("creates a post with tags", () => {
    const post = createPost({
      title: "TypeScript",
      body: "Learning TypeScript",
      authorId: 1,
      tags: ["coding", "typescript"],
    });

    expect(post.tags).toContain("typescript");
    expect(post.tags).toHaveLength(2);
  });

  it("uses an empty array when no tags are provided", () => {
    const post = createPost({
      title: "First Post",
      body: "Hello world",
      authorId: 1,
    });

    expect(post.tags).toEqual([]);
  });
});

describe("getPostsByAuthor", () => {
  it("returns posts belonging to an author", () => {
    const posts = [
      createPost({
        title: "Post One",
        body: "Content",
        authorId: 1,
      }),
      createPost({
        title: "Post Two",
        body: "Content",
        authorId: 2,
      }),
    ];

    const result = getPostsByAuthor(posts, 1);

    expect(result).toHaveLength(1);
    expect(result).toContainEqual(
      expect.objectContaining({ title: "Post One" })
    );
  });

  it("returns an empty array for an unknown author", () => {
    expect(getPostsByAuthor([], 999)).toEqual([]);
  });
});

describe("countPostsByAuthor", () => {
  it("counts posts belonging to an author", () => {
    const posts = [
      createPost({
        title: "Post One",
        body: "Content",
        authorId: 1,
      }),
      createPost({
        title: "Post Two",
        body: "Content",
        authorId: 1,
      }),
      createPost({
        title: "Post Three",
        body: "Content",
        authorId: 2,
      }),
    ];

    expect(countPostsByAuthor(posts, 1)).toBeGreaterThan(0);
    expect(countPostsByAuthor(posts, 1)).toBe(2);
    expect(countPostsByAuthor(posts, 999)).toBe(0);
  });
});