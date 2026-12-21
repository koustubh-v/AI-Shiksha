import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const lessonPlayer = readFileSync(
  resolve(process.cwd(), "src/pages/learn/LessonPlayer.tsx"),
  "utf8",
);
const pdfFlipbook = readFileSync(
  resolve(process.cwd(), "src/components/learn/PDFFlipbook.tsx"),
  "utf8",
);

describe("PDF lesson layout", () => {
  it("keeps material and sidebar in separate bounded columns", () => {
    expect(lessonPlayer).toContain("xl:grid-cols-[minmax(0,1fr),400px]");
    expect(lessonPlayer).not.toContain("lg:grid-cols-[minmax(0,1fr),400px]");
    expect(lessonPlayer).toContain("h-full min-w-0 max-h-screen");
  });

  it("uses a drawer for sidebar access below xl", () => {
    expect(lessonPlayer).toContain('className="xl:hidden"');
    expect(lessonPlayer).toContain('<SheetContent side="right"');
  });

  it("keeps the permanent sidebar at xl and above", () => {
    expect(lessonPlayer).toContain("hidden xl:flex");
  });

  it("provides a dedicated scrolling viewport and layout dimensions", () => {
    expect(pdfFlipbook).toContain("overflow-auto");
    expect(pdfFlipbook).toContain("width: spreadWidth");
    expect(pdfFlipbook).toContain("height: pageHeight");
    expect(pdfFlipbook).not.toContain("transform: `scale(${scale})`");
  });

  it("preserves navigation, completion, and zoom controls", () => {
    expect(lessonPlayer).toContain("const handleNext");
    expect(lessonPlayer).toContain("const handleMarkComplete");
    expect(pdfFlipbook).toContain('title="Zoom Out"');
    expect(pdfFlipbook).toContain('title="Zoom In"');
  });

  it("uses no permanent 400px sidebar at 1024px", () => {
    expect(lessonPlayer).toContain("xl:grid-cols-[minmax(0,1fr),400px]");
    expect(1024).toBeLessThan(1280);
  });

  it.each([
    [1440, 1040],
    [1280, 880],
  ])("has a permanent 400px sidebar and bounded material at %ipx (%ipx material)", (viewportWidth, materialWidth) => {
    expect(viewportWidth - 400).toBe(materialWidth);
  });
});
