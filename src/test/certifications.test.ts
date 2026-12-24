import { describe, expect, it } from "vitest";

import { certifications } from "@/data/portfolio";

describe("Certifications", () => {
  it("le programme McKinsey.org Forward Program ouvre le certificat Google Drive", () => {
    const forward = certifications.find((c) => c.title === "McKinsey.org Forward Program");
    expect(forward?.org).toBe("McKinsey.org");
    expect(forward?.date).toBe("déc.");
    expect(forward?.href).toBe(
      "https://drive.google.com/file/d/1FQx6WdD5ax4_u4X_NCdL-ZKxTJkNB-qq/view?usp=drive_link",
    );
  });

  it("les certifications vont de la plus récente à la plus ancienne", () => {
    expect(certifications.map((c) => c.title)).toEqual([
      "McKinsey.org Forward Program",
      "The African Data Economy in the Global Context",
      "Design of Experiments",
      "Consumer Understanding",
      "Project Management",
      "Food Product Development",
      "Successful Entrepreneur Training",
      "Entrepreneuriat · Création de solutions",
      "Entrepreneuriat · Génération d'idées",
    ]);
  });

  it("la certification GIZ DataCipation est listée avec son code de vérification", () => {
    const giz = certifications.find((c) => c.org === "GIZ DataCipation");
    expect(giz).toBeDefined();
    expect(giz?.title).toBe("The African Data Economy in the Global Context");
    expect(giz?.date).toBe("nov.");
    expect(giz?.code).toBe("6777329865HE");
  });

  it("la carte GIZ ouvre le certificat sur Google Drive au clic", () => {
    const giz = certifications.find((c) => c.org === "GIZ DataCipation");
    expect(giz?.href).toBe(
      "https://drive.google.com/file/d/1FMUnrS80C6tRSr_Qq0gQwcGACo4Kl9Dn/view?usp=drive_link",
    );
  });

  it("chaque certification a un organisme, un titre, un descriptif et des étiquettes", () => {
    for (const c of certifications) {
      expect(c.org.length).toBeGreaterThan(0);
      expect(c.title.length).toBeGreaterThan(0);
      expect(c.body.length).toBeGreaterThan(0);
      expect(c.tags.length).toBeGreaterThan(0);
    }
  });

  it("une certification sans lien de partage porte un code de vérification", () => {
    for (const c of certifications) {
      if (!c.href) expect((c.code ?? "").length).toBeGreaterThan(0);
    }
  });
});
