import { describe, it, expect } from "vitest";
import { getPixelId, PIXEL_BY_RESTAURANT } from "./metaPixel.js";

describe("getPixelId", () => {
  it("as duas unidades de BC usam o pixel de Balneário Camboriú", () => {
    expect(getPixelId("5eee7b72-7cdc-4ffc-90fd-2058c51dd0bc")).toBe("2083528619103624");
    expect(getPixelId("ebbfcb6e-fcd4-401e-8435-4ac3045f4b35")).toBe("2083528619103624");
  });

  it("Maringá usa o pixel de Maringá", () => {
    expect(getPixelId("d0b048a1-23dd-4ba7-9112-49af9497d458")).toBe("2270517030125437");
  });

  it("unidade sem pixel retorna null (não dispara nada)", () => {
    expect(getPixelId("unidade-inexistente")).toBeNull();
    expect(getPixelId(undefined)).toBeNull();
  });

  it("todo pixel é um ID numérico", () => {
    for (const id of Object.values(PIXEL_BY_RESTAURANT)) {
      expect(id).toMatch(/^\d{15,16}$/);
    }
  });
});
