import { render, screen, fireEvent, within } from "@testing-library/react";
import SearchFilter from "../components/search-filter";
import { useUserStore } from "../store/user-store";

jest.mock("../store/user-store");

const mockFilterUsers = jest.fn();
const mockFetchUsers = jest.fn();

describe("SearchFilter", () => {
  beforeEach(() => {
    (useUserStore as unknown as jest.Mock).mockReturnValue({
      filterUsers: mockFilterUsers,
      fetchUsers: mockFetchUsers,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders search input and country select", () => {
    render(<SearchFilter />);
    expect(
      screen.getByLabelText(/Search by name or email/i)
    ).toBeInTheDocument();

    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("updates search input value when typing", () => {
    render(<SearchFilter />);
    const input = screen.getByLabelText(/Search by name or email/i);
    fireEvent.change(input, { target: { value: "John" } });

    expect(input).toHaveValue("John");
  });

  it("changes country when selecting from dropdown", () => {
    render(<SearchFilter />);
    const select = screen.getByRole("combobox");

    fireEvent.mouseDown(select);

    const listbox = within(screen.getByRole("listbox"));
    fireEvent.click(listbox.getByText("Germany"));

    expect(select).toHaveTextContent("Germany");
  });
});
