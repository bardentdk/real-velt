import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/layout/SiteHeader";

describe("site header", () => {
  it("keeps the public navigation focused and compact", () => {
    render(<SiteHeader />);

    expect(screen.getByLabelText("Accueil Velt")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /démarrer/i })).toHaveAttribute(
      "href",
      "/contact"
    );
    expect(screen.queryByRole("link", { name: /espace client/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^faq$/i })).not.toBeInTheDocument();
  });
});
