import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import Projects from "./Projects";

// L'étude de cas est chargée à la demande (lazy) : elle arrive un instant après
// le premier affichage. On attend qu'elle soit là pour tester une section complète.
async function afficherProjets() {
  render(<Projects />);
  return screen.findByRole("article", { name: /design tokens/i });
}

describe("Projects", () => {
  it("charge l'étude de cas design tokens en tête de section", async () => {
    const etudeDeCas = await afficherProjets();

    expect(etudeDeCas).toBeInTheDocument();
  });

  it("affiche tous les projets, sans filtre", async () => {
    await afficherProjets();

    for (const project of projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
    }
    expect(
      screen.queryByRole("group", { name: "Filtrer par catégorie" }),
    ).not.toBeInTheDocument();
  });
});
