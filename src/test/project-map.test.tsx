import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/pages/Index";
import { projects } from "@/components/ProjectsSection";

it("relie chaque projet de la carte à sa fiche", () => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  try {
    render(<TooltipProvider><Index /></TooltipProvider>);
    expect(screen.queryByRole("region", {name: "Projet sélectionné"})).toBeNull();
    for (const project of projects) {
      const node = screen.getByRole("button", { name: project.title });
      fireEvent.keyDown(node, { key: "Enter" });
      expect(node).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("heading", {name: project.title})).toBeVisible();
      expect(window.location.hash).toBe("#overview/" + project.id);
    }
    fireEvent.click(screen.getByRole("button", {name: "Agrandir la fiche"}));
    expect(screen.getByRole("button", {name: "Rétablir la vue partagée"})).toBeVisible();
    fireEvent.click(screen.getByRole("button", {name: "Rétablir la vue partagée"}));
    expect(screen.getByRole("button", {name: "Agrandir la fiche"})).toBeVisible();
    expect(screen.getByRole("heading", {name: "Virology"})).toBeVisible();
    fireEvent.click(screen.getByRole("button", {name: "Masquer la fiche"}));
    expect(screen.queryByRole("region", {name: "Projet sélectionné"})).toBeNull();
    expect(window.location.hash).toBe("#overview");
    const node = screen.getByRole("button", {name: "Virology"});
    expect(node).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(node);
    expect(screen.getByRole("heading", {name: "Virology"})).toBeVisible();
    expect(screen.getByRole("heading", {name: "Démarche"})).toBeVisible();
    expect(screen.getByRole("heading", {name: "Axes de travail"})).toBeVisible();
    expect(screen.getByRole("heading", {name: "Compétences développées"})).toBeVisible();
    expect(screen.queryByRole("heading", {name: "Technologies"})).toBeNull();
    expect(screen.queryByRole("heading", {name: "Mon rôle"})).toBeNull();
    expect(screen.queryByRole("link", {name: "Code source"})).toBeNull();
  } finally {
    vi.unstubAllGlobals();
  }
});
