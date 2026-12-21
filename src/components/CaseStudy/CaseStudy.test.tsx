import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import CaseStudy from "./CaseStudy";

describe("CaseStudy", () => {
  it("s'affiche fermée : le détail n'est pas dans la page", () => {
    render(<CaseStudy />);

    expect(
      screen.getByRole("button", { name: "Lire l'étude de cas" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("heading", { name: "Une source, deux lecteurs" }),
    ).not.toBeInTheDocument();
  });

  it("déplie puis replie le détail au clic", async () => {
    const user = userEvent.setup();
    render(<CaseStudy />);

    await user.click(screen.getByRole("button", { name: "Lire l'étude de cas" }));

    const bouton = screen.getByRole("button", { name: "Masquer le détail" });
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("heading", { name: "Une source, deux lecteurs" }),
    ).toBeInTheDocument();

    await user.click(bouton);

    expect(
      screen.queryByRole("heading", { name: "Une source, deux lecteurs" }),
    ).not.toBeInTheDocument();
  });
});
