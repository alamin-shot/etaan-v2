// Delivery zones and free-shipping threshold (D-048), amounts in poisha.
export const MOCK_DELIVERY = {
  zones: [
    {
      id: "inside_dhaka",
      name: { en: "Inside Dhaka", bn: "ঢাকার ভেতরে" },
      fee: 8000,
      etaDays: { min: 1, max: 2 },
    },
    {
      id: "outside_dhaka",
      name: { en: "Outside Dhaka", bn: "ঢাকার বাইরে" },
      fee: 15000,
      etaDays: { min: 3, max: 5 },
    },
  ],
  freeShippingThreshold: 300000,
} as const;
