import { render, screen } from "@testing-library/react";

import { MainNav } from "@/components/navigation/main-nav";
import { siteConfig } from "@/config/site";

jest.mock("next/navigation", () => ({
  usePathname: () => "/pricing",
}));

describe("MainNav", () => {
  it("renders configured navigation links and highlights active path", () => {
    render(<MainNav />);

    siteConfig.navigation.forEach((item) => {
      const link = screen.getByRole("link", { name: item.label });
      expect(link).toHaveAttribute("href", item.href);
    });

    const activeLink = screen.getByRole("link", { name: "Pricing" });
    expect(activeLink.className).toContain("text-slate-950");
  });
});
