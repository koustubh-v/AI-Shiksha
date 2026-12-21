import React, { useEffect } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PDFFlipbook from "./PDFFlipbook";

vi.mock("react-pdf", () => ({
  pdfjs: { GlobalWorkerOptions: {}, version: "test" },
  Document: ({ children, onLoadSuccess }: any) => {
    useEffect(() => {
      onLoadSuccess?.({ numPages: 2 });
    }, []);
    return <div data-testid="pdf-document">{children}</div>;
  },
  Page: ({ pageNumber, width, height }: any) => (
    <div data-testid={`pdf-page-${pageNumber}`} style={{ width, height }} />
  ),
}));

vi.mock("react-pageflip", () => ({
  default: ({ children, width, height }: any) => (
    <div data-testid="flipbook" style={{ width, height }}>
      {children}
    </div>
  ),
}));

vi.mock("pdfjs-dist/build/pdf.worker.min.mjs?url", () => ({ default: "worker.js" }));

describe("PDFFlipbook zoom layout", () => {
  it.each([
    [100, 400, 570, 800],
    [120, 480, 684, 960],
    [160, 640, 912, 1280],
    [200, 800, 1140, 1600],
  ])("uses layout dimensions at %i%%", (zoom, pageWidth, pageHeight, spreadWidth) => {
    render(<PDFFlipbook pdfUrl="test.pdf" />);

    const zoomIn = screen.getByTitle("Zoom In");
    const clicks = zoom === 100 ? 0 : zoom === 120 ? 2 : zoom === 160 ? 6 : 10;
    for (let i = 0; i < clicks; i++) fireEvent.click(zoomIn);

    expect(screen.getByText(`${zoom}%`)).toBeInTheDocument();

    const viewport = document.querySelector(".overflow-auto");
    expect(viewport).toHaveClass("overflow-auto");

    const wrapper = viewport?.querySelector(":scope > div") as HTMLElement;
    expect(parseFloat(wrapper.style.width)).toBeCloseTo(spreadWidth, 8);
    expect(parseFloat(wrapper.style.height)).toBeCloseTo(pageHeight, 8);

    const flipbook = screen.getByTestId("flipbook");
    expect(parseFloat(flipbook.style.width)).toBeCloseTo(pageWidth, 8);
    expect(parseFloat(flipbook.style.height)).toBeCloseTo(pageHeight, 8);
    expect(flipbook.style.transform).not.toContain("scale");
  });

  it("keeps zoom and pan controls usable", () => {
    render(<PDFFlipbook pdfUrl="test.pdf" />);

    fireEvent.click(screen.getByTitle("Zoom In"));
    expect(screen.getByText("110%")).toBeInTheDocument();
    fireEvent.click(screen.getByTitle("Zoom Out"));
    expect(screen.getByText("100%")).toBeInTheDocument();
  });
});
