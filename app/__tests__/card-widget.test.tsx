import { fireEvent, render, screen } from "@testing-library/react";
import CardWidget from "../components/card-widget";
import { createMockUser } from "../utils/user-factory";

describe("CardWidget", () => {
  it("renders user name, email and country", () => {
    const mockUser = createMockUser({
      name: { title: "Mr", first: "John", last: "Doe" },
    });
    render(<CardWidget user={mockUser} />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
    expect(screen.getByText("United States")).toBeInTheDocument();
  });

  it("opens UserDialog when Show More Details button is clicked", () => {
    const mockUser = createMockUser();
    render(<CardWidget user={mockUser} />);

    const btn = screen.getByText(/Show More Details/i);
    fireEvent.click(btn);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
