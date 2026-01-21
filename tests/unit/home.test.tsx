import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("Home page", () => {
  it("renders the Notes headline", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "Notes",
        level: 1,
      }),
    ).toBeVisible();
  });
});
