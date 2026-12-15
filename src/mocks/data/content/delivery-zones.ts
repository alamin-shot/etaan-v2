// Delivery zones and free-shipping threshold (D-048), amounts in poisha.
export const MOCK_DELIVERY = {
  zones: [
    {
      id: "inside_dhaka",
      name: "Inside Dhaka",
      fee: 8000,
      etaDays: { min: 1, max: 2 },
    },
    {
      id: "outside_dhaka",
      name: "Outside Dhaka",
      fee: 15000,
      etaDays: { min: 3, max: 5 },
    },
  ],
  freeShippingThreshold: 300000,
} as const;
