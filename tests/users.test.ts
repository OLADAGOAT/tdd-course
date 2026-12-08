import { describe, it, expect } from "vitest";

import {
  createUser,
  formatUser,
  addSkill,
  findUserByEmail,
  filterUsersByCountry,
} from "../src/users.js";

describe("createUser", () => {
  it("creates a user with default values", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: null,
        country: null,
      },
      skills: [],
      avatar: null,
    });
  });

  it("creates a user with an address", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: "Paris",
        country: "France",
      },
    });

    expect(user).toHaveProperty("address.city", "Paris");
    expect(user).toHaveProperty("address.country", "France");
  });

  it("assigns unique IDs", () => {
    const first = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const second = createUser({
      name: "Bob",
      email: "bob@example.com",
    });

    expect(first.id).not.toBe(second.id);
  });
});

describe("formatUser", () => {
  it("returns id, name and email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(formatUser(user)).toMatchObject({
      id: user.id,
      name: "Alice",
      email: "alice@example.com",
    });
  });

  it("excludes unnecessary properties", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const formatted = formatUser(user);

    expect(formatted).not.toHaveProperty("address");
    expect(formatted).not.toHaveProperty("skills");
    expect(formatted).not.toHaveProperty("avatar");
  });
});

describe("addSkill", () => {
  it("adds a skill to a user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const updated = addSkill(user, "TypeScript");

    expect(updated.skills).toContain("TypeScript");
    expect(updated.skills).toHaveLength(1);
  });

  it("does not modify the original user", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    addSkill(user, "JavaScript");

    expect(user.skills).toHaveLength(0);
  });
});

describe("findUserByEmail", () => {
  it("finds a user by email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(
      findUserByEmail([user], "alice@example.com")
    ).toMatchObject({
      name: "Alice",
    });
  });

  it("returns null when the user does not exist", () => {
    expect(
      findUserByEmail([], "ghost@example.com")
    ).toBeNull();
  });
});

describe("filterUsersByCountry", () => {
  it("returns users from the specified country", () => {
    const users = [
      createUser({
        name: "Alice",
        email: "alice@example.com",
        address: { country: "France" },
      }),
      createUser({
        name: "Bob",
        email: "bob@example.com",
        address: { country: "England" },
      }),
    ];

    const result = filterUsersByCountry(users, "France");

    expect(result).toHaveLength(1);
    expect(result).toContainEqual(
      expect.objectContaining({ name: "Alice" })
    );
  });

  it("returns an empty array when nobody matches", () => {
    expect(filterUsersByCountry([], "France")).toEqual([]);
  });
});