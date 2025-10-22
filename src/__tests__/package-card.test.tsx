import { render, screen } from "@testing-library/react";

import { PackageCard } from "@/components/pricing/package-card";
import type { PackageItem } from "@/types/content";

const pkg: PackageItem = {
  name: "Product Launch",
  tagline: "Showcase product value for market moments",
  useCase: "GTM",
  fromPrice: "$3,500",
  bullets: ["Launch narrative", "Storyboard", "Production"],
  ctaLabel: "Start This Project",
  ctaHref: "https://calendly.com/thebullseye",
};

describe("PackageCard", () => {
  it("renders package details and CTA", () => {
    render(<PackageCard pkg={pkg} highlight />);

    expect(screen.getByText(pkg.name)).toBeInTheDocument();
    expect(screen.getByText(pkg.tagline)).toBeInTheDocument();
    expect(screen.getByText(pkg.fromPrice)).toBeInTheDocument();
    pkg.bullets.forEach((bullet) => {
      expect(screen.getByText(bullet)).toBeInTheDocument();
    });
    expect(screen.getByText(/Most popular/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: pkg.ctaLabel });
    expect(link).toHaveAttribute("href", pkg.ctaHref);
  });
});
