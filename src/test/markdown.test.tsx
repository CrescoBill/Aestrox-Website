import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Markdown, safeHref } from "@/lib/markdown";

describe("Markdown", () => {
  it("renders links, bold text and lists from assistant replies", () => {
    render(
      <Markdown
        text={
          "**Lite** starts at ₹499.\n\n- See [pricing](https://aestrox.com/products/pos/pricing/)\n- Email hello@aestrox.com\n- Visit https://play.google.com/store/apps/details?id=com.aestrox.pos."
        }
      />,
    );
    expect(screen.getByText("Lite").tagName).toBe("STRONG");
    expect(screen.getByRole("link", { name: "pricing" })).toHaveAttribute(
      "href",
      "https://aestrox.com/products/pos/pricing/",
    );
    expect(screen.getByRole("link", { name: "pricing" })).not.toHaveAttribute("target");
    expect(screen.getByRole("link", { name: "hello@aestrox.com" })).toHaveAttribute(
      "href",
      "mailto:hello@aestrox.com",
    );
    const play = screen.getByRole("link", { name: /play\.google\.com/ });
    expect(play).toHaveAttribute("target", "_blank");
    expect(play).toHaveAttribute("rel", "noopener noreferrer");
    expect(play.getAttribute("href")?.endsWith("com.aestrox.pos")).toBe(true);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("never links unsafe URLs or renders HTML", () => {
    const { container } = render(
      <Markdown text={'[click](javascript:alert(1)) <img src=x onerror="alert(1)">'} />,
    );
    expect(container.querySelector("a")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("<img");
    expect(safeHref("data:text/html,hi")).toBeNull();
    expect(safeHref("//evil.example")).toBeNull();
    expect(safeHref("/blog/")).toBe("/blog/");
  });

  it("renders article headings and tables", () => {
    render(
      <Markdown
        variant="article"
        text={"## Paper\n\n| | 58 mm | 80 mm |\n| --- | --- | --- |\n| Width | 48 mm | 72 mm |"}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Paper" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "80 mm" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Width" })).toBeInTheDocument();
  });
});
