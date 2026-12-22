import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductCard } from "@/components/shared/product-card";
import { CartStoreProvider } from "@/store/provider/CartStoreProvider";
import type { ProductCard as Card } from "@/types/api/catalog";

const labels = {
  badges: {
    new: "New",
    sale: "Sale",
    flash_sale: "Flash sale",
    best_seller: "Best seller",
    sold_out: "Sold out",
  },
  price: { current: "Price", original: "Was" },
  quickAdd: "Quick add {name}",
};
const image = {
  src: "/mock/a.webp",
  alt: "Oxford shirt",
  width: 1200,
  height: 1500,
};
const product: Card = {
  id: "prd_1",
  slug: "oxford-shirt",
  name: "Oxford shirt",
  image,
  hoverImage: { ...image, src: "/mock/b.webp" },
  price: { amount: 150000, currency: "BDT" },
  compareAtPrice: { amount: 200000, currency: "BDT" },
  badges: ["new", "sale"],
  colours: [],
  availability: "in_stock",
  fitLabel: "Slim fit",
};

const renderCard = (overrides: Partial<Card> = {}, imageOnly = false) =>
  render(
    <CartStoreProvider>
      <ProductCard
        product={{ ...product, ...overrides }}
        labels={labels}
        sizes="25vw"
        imageOnly={imageOnly}
      />
    </CartStoreProvider>,
  );

describe("ProductCard", () => {
  it("links to the product page with name, fit, badges and both prices", () => {
    renderCard();
    expect(screen.getByRole("link", { name: "Oxford shirt" })).toHaveAttribute(
      "href",
      "/p/oxford-shirt",
    );
    expect(screen.getByText("Slim fit")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("Sale")).toBeInTheDocument();
    expect(screen.getByText(/Was/)).toBeInTheDocument();
    // The hover photo is decorative: one image with alt text per card.
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  it("shows only 'Sold out' when the product is sold out", () => {
    renderCard({ availability: "out" });
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    expect(screen.queryByText("New")).not.toBeInTheDocument();
  });

  it("image-only density keeps the text for screen readers", () => {
    renderCard({}, true);
    const link = screen.getByRole("link", { name: "Oxford shirt" });
    expect(link.closest(".sr-only")).not.toBeNull();
  });
});
