import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SiteSearch } from "./SiteSearch";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

describe("SiteSearch", () => {
  it("suggests catalog matches and navigates on click", async () => {
    const user = userEvent.setup();
    render(<SiteSearch />);

    const input = document.getElementById("site-search");
    expect(input).toBeTruthy();
    await user.type(input as HTMLInputElement, "cardal");

    expect(
      await screen.findByText("Remera Oversize Cardal"),
    ).toBeInTheDocument();

    await user.click(screen.getByText("Remera Oversize Cardal"));
    expect(push).toHaveBeenCalledWith("/productos/remera-oversize-cardal");
  });

  it("shows an empty state when nothing matches", async () => {
    const user = userEvent.setup();
    render(<SiteSearch />);

    const input = document.getElementById("site-search");
    expect(input).toBeTruthy();
    await user.type(input as HTMLInputElement, "xyzzy");
    expect(
      await screen.findByText(/no encontramos productos/i),
    ).toBeInTheDocument();
  });
});
