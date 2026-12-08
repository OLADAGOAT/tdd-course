import { describe, it, expect } from "vitest";
import { sayHello } from "../src/index.js";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("sayHello", () => {
  it("returns an uppercase greeting", () => {
    expect(sayHello("Ola")).toBe("Hello OLA");
  });

  it("accepts an empty string", () => {
    expect(sayHello("")).toBe("Hello ");
  });

  it.each([
    [12, "a number"],
    [true, "a boolean"],
    [null, "null"],
    [undefined, "undefined"],
    [{ name: "Bob" }, "an object"],
    [[1, 2, 3], "an array"],
  ])("throws when passed %s (%s)", (input, _description) => {
    expect(() => sayHello(input)).toThrow(
      ERROR_MESSAGES.stringError
    );
  });
});