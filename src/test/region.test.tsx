import { render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Regional, currentRegion, regionScript } from "@/lib/region";

const runScript = (search = "") => {
  window.history.replaceState(null, "", "/" + search);
  new Function(regionScript)();
  return document.documentElement.dataset["region"];
};
const realFormat = Intl.DateTimeFormat;
const withTimeZone = (timeZone: string) => {
  Intl.DateTimeFormat = function () {
    return { resolvedOptions: () => ({ timeZone }) };
  } as unknown as typeof Intl.DateTimeFormat;
};

afterEach(() => {
  Intl.DateTimeFormat = realFormat;
  delete document.documentElement.dataset["region"];
  window.history.replaceState(null, "", "/");
});

describe("Pricing region", () => {
  it("shows India prices for the India time zone", () => {
    withTimeZone("Asia/Kolkata");
    expect(runScript()).toBe("india");
    expect(currentRegion()).toBe("india");
  });

  it("shows international prices elsewhere", () => {
    withTimeZone("America/New_York");
    expect(runScript()).toBe("international");
    expect(currentRegion()).toBe("international");
    withTimeZone("Asia/Dubai");
    expect(runScript()).toBe("international");
  });

  it("can be previewed with a query parameter", () => {
    withTimeZone("Asia/Kolkata");
    expect(runScript("?region=international")).toBe("international");
  });

  it("renders both versions for CSS to choose", () => {
    const { container } = render(<Regional india="₹499" international="$19" />);
    expect(container.querySelector(".region-india")?.textContent).toBe("₹499");
    expect(container.querySelector(".region-international")?.textContent).toBe("$19");
  });
});
