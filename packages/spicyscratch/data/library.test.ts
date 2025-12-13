import { validateLibraryUrl } from "./library";

describe("validateLibraryUrl", () => {
  it("should validate hostname & pathname", () => {
    // valid hostnames
    // -------------------------------------------------------------------------
    expect(
      validateLibraryUrl("https://www.spicyscratch.com", ["spicyscratch.com"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com", ["spicyscratch.com"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://library.spicyscratch.com", ["spicyscratch.com"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://library.spicyscratch.com", [
        "library.spicyscratch.com",
      ]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/", ["spicyscratch.com/"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com", ["spicyscratch.com/"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/", ["spicyscratch.com"]),
    ).toBe(true);

    // valid pathnames
    // -------------------------------------------------------------------------
    expect(
      validateLibraryUrl("https://spicyscratch.com/path", ["spicyscratch.com"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/path/", ["spicyscratch.com"]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/specific/path", [
        "spicyscratch.com/specific/path",
      ]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/specific/path/", [
        "spicyscratch.com/specific/path",
      ]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/specific/path", [
        "spicyscratch.com/specific/path/",
      ]),
    ).toBe(true);
    expect(
      validateLibraryUrl("https://spicyscratch.com/specific/path/other", [
        "spicyscratch.com/specific/path",
      ]),
    ).toBe(true);

    // invalid hostnames
    // -------------------------------------------------------------------------
    expect(() =>
      validateLibraryUrl("https://xspicyscratch.com", ["spicyscratch.com"]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://x-spicyscratch.com", ["spicyscratch.com"]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.comx", ["spicyscratch.com"]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.comx", ["spicyscratch.com"]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.com.mx", ["spicyscratch.com"]),
    ).toThrow();
    // protocol must be https
    expect(() =>
      validateLibraryUrl("http://spicyscratch.com.mx", ["spicyscratch.com"]),
    ).toThrow();

    // invalid pathnames
    // -------------------------------------------------------------------------
    expect(() =>
      validateLibraryUrl("https://spicyscratch.com/specific/other/path", [
        "spicyscratch.com/specific/path",
      ]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.com/specific/paths", [
        "spicyscratch.com/specific/path",
      ]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.com/specific/path-s", [
        "spicyscratch.com/specific/path",
      ]),
    ).toThrow();
    expect(() =>
      validateLibraryUrl("https://spicyscratch.com/some/specific/path", [
        "spicyscratch.com/specific/path",
      ]),
    ).toThrow();
  });
});
