import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Todo from "./Todo";
import { describe, test, expect, vi, beforeEach } from "vitest";

describe("Todo component", () => {
  const mockTodo = {
    text: "Chimichanga",
    done: false,
  };

  let mockDelete;
  let mockComplete;
  let user;

  beforeEach(() => {
    mockDelete = vi.fn();
    mockComplete = vi.fn();
    user = userEvent.setup();
  });

  test("renders a todo item", () => {
    render(
      <Todo
        todo={mockTodo}
        onClickComplete={mockComplete}
        onClickDelete={mockDelete}
      />,
    );
    expect(screen.getByText("Chimichanga")).toBeInTheDocument();
    expect(screen.getByText("Set as done")).toBeInTheDocument();
    expect(screen.getByText("This todo is not done")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });

  test("calls onClickComplete when Set as done is clicked", async () => {
    render(
      <Todo
        todo={mockTodo}
        onClickComplete={mockComplete}
        onClickDelete={mockDelete}
      />,
    );
    await user.click(screen.getByText("Set as done"));
    expect(mockComplete).toHaveBeenCalled();
  });

  test("calls onClickDelete when Delete is clicked", async () => {
    render(
      <Todo
        todo={mockTodo}
        onClickComplete={mockComplete}
        onClickDelete={mockDelete}
      />,
    );
    await user.click(screen.getByText("Delete"));
    expect(mockDelete).toHaveBeenCalled();
  });
});
