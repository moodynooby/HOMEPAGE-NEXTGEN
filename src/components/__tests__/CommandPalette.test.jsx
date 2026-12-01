import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CommandPalette from "@/components/CommandPalette";

describe("CommandPalette", () => {
	it("opens shortcuts modal on pressing '?'", async () => {
		render(
			<MemoryRouter>
				<CommandPalette />
			</MemoryRouter>,
		);

		expect(screen.queryByText("Keyboard Shortcuts")).not.toBeInTheDocument();

		fireEvent.keyDown(window, { key: "?" });

		await waitFor(() => {
			expect(screen.getByText("Keyboard Shortcuts")).toBeInTheDocument();
		});
		expect(screen.getByText("Go to Projects")).toBeInTheDocument();
	});
});
