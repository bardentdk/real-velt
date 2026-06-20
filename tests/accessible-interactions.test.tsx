import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccessibleAccordion } from "@/components/ui/AccessibleAccordion";
import { AccessibleTabs } from "@/components/ui/AccessibleTabs";
import { ContactReadinessChecklist } from "@/components/marketing/ContactReadinessChecklist";

describe("accessible interactive components", () => {
  it("switches tabs with click and keyboard arrows", () => {
    render(
      <AccessibleTabs
        label="Test tabs"
        items={[
          { id: "one", label: "Premier", content: <p>Contenu un</p> },
          { id: "two", label: "Deuxième", content: <p>Contenu deux</p> }
        ]}
      />
    );

    const firstTab = screen.getByRole("tab", { name: "Premier" });
    const secondTab = screen.getByRole("tab", { name: "Deuxième" });

    expect(firstTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Contenu un")).toBeVisible();

    fireEvent.click(secondTab);

    expect(secondTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Contenu deux")).toBeVisible();

    fireEvent.keyDown(secondTab, { key: "ArrowLeft" });

    expect(firstTab).toHaveAttribute("aria-selected", "true");
  });

  it("toggles accordion panels with aria-expanded", () => {
    render(
      <AccessibleAccordion
        items={[
          { title: "Principe un", content: <p>Détail un</p> },
          { title: "Principe deux", content: <p>Détail deux</p> }
        ]}
      />
    );

    const firstButton = screen.getByRole("button", { name: "Principe un" });
    const secondButton = screen.getByRole("button", { name: "Principe deux" });

    expect(firstButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Détail un")).toBeVisible();

    fireEvent.click(secondButton);

    expect(firstButton).toHaveAttribute("aria-expanded", "false");
    expect(secondButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Détail deux")).toBeVisible();
  });

  it("updates the contact readiness checklist status", () => {
    render(<ContactReadinessChecklist />);

    expect(
      screen.getByText("Cochez les éléments déjà clarifiés pour préparer l’échange.")
    ).toBeVisible();

    fireEvent.click(screen.getByRole("checkbox", { name: /Objectif métier/i }));

    expect(screen.getByText("1 élément sur 5 déjà clarifié.")).toBeVisible();
  });
});
