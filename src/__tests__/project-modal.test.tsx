import { render, screen } from "@testing-library/react";

import { ProjectModal } from "@/components/portfolio/project-modal";
import type { PortfolioItem } from "@/types/content";

const project: PortfolioItem = {
  id: "test-project",
  title: "Test Project",
  client: "Test Client",
  industry: "Fintech",
  stage: "Series A",
  projectType: "Launch",
  useCase: ["Marketing"],
  resultMetric: "50% lift in demo requests",
  videoUrl: "https://player.vimeo.com/video/123",
  thumbnail: "https://images.example.com/thumb.jpg",
  description: {
    challenge: "Explain the problem clearly",
    solution: "Crafted a narrative with UI overlays",
    results: "Improved conversion by 50%",
  },
};

describe("ProjectModal", () => {
  it("renders project details when open", () => {
    render(<ProjectModal project={project} open onOpenChange={jest.fn()} />);

    expect(screen.getByText(project.title)).toBeInTheDocument();
    expect(screen.getByText(project.client, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(project.description.challenge)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Let'?s connect – to create similar impact/i }),
    ).toBeInTheDocument();
  });
});
