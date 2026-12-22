import { fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { SeoFields } from "@/components/shared/admin/seo/SeoFields";
import { Form } from "@/components/shared/form";
import { displayUrl } from "@/lib/seo/display-url";
import admin from "@/messages/en/admin.json";

const labels = { title: "Search title", description: "Search description" };
const hints = { title: "Leave empty.", description: "Leave empty." };

function Harness({ category = false }) {
  const form = useForm({
    defaultValues: {
      seoTitle: "",
      seoDescription: "",
      name: "Shirts",
      description: "Cotton shirts.",
    },
  });
  return (
    <Form form={form}>
      <SeoFields
        siteName="Brand"
        url="etaan.com › about"
        labels={labels}
        hints={hints}
        t={admin.seoFields}
        {...(category
          ? { fallbackFields: { title: "name", description: "description" } }
          : { defaults: { title: "About us", description: "Who we are." } })}
      />
    </Form>
  );
}

// Browsers name the figure from its caption; jsdom does not, so the caption is checked as text.
const preview = () => screen.getByRole("figure");

// L4, D-278: the counter and the preview follow the fields; empty falls back like the shop.
describe("SeoFields", () => {
  it("shows the page's own text until a title is typed, and counts it", () => {
    render(<Harness />);
    expect(preview()).toHaveTextContent("Google preview");
    expect(preview()).toHaveTextContent("About us | Brand");
    expect(preview()).toHaveTextContent("Who we are.");
    expect(screen.getByText("Leave empty. 0/60")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox", { name: "Search title" }), {
      target: { value: "Our story" },
    });
    expect(preview()).toHaveTextContent("Our story | Brand");
    expect(screen.getByText("Leave empty. 9/60")).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Search title" }),
    ).toHaveAttribute("maxlength", "60");
  });

  it("falls back to the form's own name and description (categories)", () => {
    render(<Harness category />);
    expect(preview()).toHaveTextContent("Shirts | Brand");
    expect(preview()).toHaveTextContent("Cotton shirts.");
  });

  it("writes addresses the way Google shows them", () => {
    expect(displayUrl("https://www.etaan.com", "")).toBe("etaan.com");
    expect(displayUrl("https://etaan.com", "/c/men/shirts")).toBe(
      "etaan.com › c › men › shirts",
    );
  });
});
