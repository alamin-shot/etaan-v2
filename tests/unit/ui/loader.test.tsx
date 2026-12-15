import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Loader } from "@/components/shared/loader";
import { LOADER_VARIANTS } from "@/constants/ui/variants";

describe("Loader", () => {
  it.each(LOADER_VARIANTS)(
    "%s: is a polite status with the given label",
    (variant) => {
      render(<Loader variant={variant} label="Loading" />);
      const status = screen.getByRole("status");
      expect(status).toHaveAttribute("aria-live", "polite");
      expect(status).toHaveTextContent("Loading");
    },
  );
});
