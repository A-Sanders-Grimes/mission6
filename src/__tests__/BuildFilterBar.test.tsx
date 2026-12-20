import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import BuildFilterBar from "@/components/BuildFilterBar";

describe("BuildFilterBar component", () => {
  it("renders spec tier buttons, shows query count, and invokes callback on click", () => {
    const onSelectTier = vi.fn();

    render(
      <BuildFilterBar
        activeTier="all"
        loading={false}
        resultCount={4}
        onSelectTier={onSelectTier}
      />
    );

    expect(screen.getByText(/4 build\(s\)/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Track Spec" }));
    expect(onSelectTier).toHaveBeenCalledWith("track-spec");
  });
});
