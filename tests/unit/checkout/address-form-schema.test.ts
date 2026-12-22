import { describe, expect, it } from "vitest";

import { TEST_ADDRESS } from "../../helpers/mock-checkout";
import { addressFormValues, toAddress } from "@/lib/checkout/address-values";
import t from "@/messages/en/checkout.json";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import { createAddressFormSchema } from "@/validations/checkout/address-form-schema";

const schema = createAddressFormSchema(t);
const filled = { ...TEST_ADDRESS, phone: "01712345678", email: "" };
const messageFor = (change: object, field: string) =>
  schema
    .safeParse({ ...filled, ...change })
    .error?.issues.find((issue) => issue.path[0] === field)?.message;

// The address form (L7): friendly messages, and exactly what the contract accepts.
describe("address form", () => {
  it("a filled form passes and becomes a valid contract address", () => {
    const values = schema.parse(filled);
    const address = toAddress(values);
    expect(address).toEqual(TEST_ADDRESS);
    expect(addressSchema.safeParse(address).success).toBe(true);
  });

  it("an empty form names every required field at once", () => {
    const empty = addressFormValues({ address: null, customer: null });
    const issues = schema.safeParse(empty).error?.issues ?? [];
    const fields = new Set(issues.map((issue) => issue.path[0]));
    expect([...fields].sort()).toEqual([
      "area",
      "districtCode",
      "divisionCode",
      "name",
      "phone",
      "street",
    ]);
  });

  it("wrong values get their own message", () => {
    expect(messageFor({ phone: "12345" }, "phone")).toBe(t.phoneInvalid);
    expect(messageFor({ email: "nope" }, "email")).toBe(t.emailInvalid);
    expect(messageFor({ divisionCode: "khulna" }, "districtCode")).toBe(
      t.districtRequired,
    );
    expect(messageFor({ note: "x".repeat(201) }, "note")).toBe(t.tooLong);
  });

  it("starts with the saved address, else the customer's contact", () => {
    const customer = {
      name: "Karim",
      phone: "+8801811111111",
      email: "k@example.com",
    };
    expect(addressFormValues({ address: null, customer })).toMatchObject({
      name: "Karim",
      phone: "01811111111",
      email: "k@example.com",
      street: "",
    });
    expect(
      addressFormValues({ address: TEST_ADDRESS, customer }),
    ).toMatchObject({ name: "Rahim Uddin", street: "House 1, Road 2" });
  });
});
