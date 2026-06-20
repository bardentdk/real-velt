import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/components/marketing/HomePage";

describe("home page imagery", () => {
  it("renders contextual images with descriptive alternatives", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("img", {
        name: /espace de travail digital avec interface web/i
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /site web premium responsive/i
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /application métier avec tableaux de bord/i
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /workflow d'automatisation/i
      })
    ).toBeInTheDocument();
  });
});
