import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";

describe("not found page", () => {
  it("offers recovery links without fake content", () => {
    render(<NotFoundPage />);

    expect(screen.getByRole("heading", { name: /page introuvable/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /revenir à l'accueil/i })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: /voir les services/i })).toHaveAttribute(
      "href",
      "/services"
    );
  });
});
