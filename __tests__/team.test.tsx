import { render, screen } from "@testing-library/react";
import TeamPage from "@/app/team/page";

describe("TeamPage", () => {
  it("should render the team heading", () => {
    render(<TeamPage />);
    expect(screen.getByText("The Loop Health Team")).toBeInTheDocument();
  });

  it("should render Pradyum's profile card", () => {
    render(<TeamPage />);
    expect(screen.getByText("Pradyum Menon")).toBeInTheDocument();
    expect(screen.getByText("Engineering Lead")).toBeInTheDocument();
  });
});
