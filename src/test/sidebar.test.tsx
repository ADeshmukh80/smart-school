import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AppSidebar from "../components/AppSidebar";

const renderSidebar = (role: string) =>
  render(
    <MemoryRouter>
      <AppSidebar role={role as any} open={true} />
    </MemoryRouter>
  );

describe("AppSidebar role-specific menu", () => {
  it("shows admin quiz management link", () => {
    renderSidebar("admin");
    expect(screen.getByText(/Quiz Management/i)).toBeInTheDocument();
  });

  it("shows teacher quiz link", () => {
    renderSidebar("teacher");
    expect(screen.getByText(/^Quiz$/i)).toBeInTheDocument();
  });

  it("shows student quiz link", () => {
    renderSidebar("student");
    expect(screen.getByText(/^Quiz$/i)).toBeInTheDocument();
  });

  it("does not show quiz link for parent", () => {
    renderSidebar("parent");
    const items = screen.queryByText(/Quiz/i);
    expect(items).toBeNull();
  });
});
