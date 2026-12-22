import type { MockCustomer } from "@/types/mocks/checkout";

// Invented people for the demo orders; their phones are made in demo-orders.ts.
export const FALLBACK: MockCustomer = {
  name: "Arif Hossain",
  divisionCode: "dhaka",
  districtCode: "dhaka",
  area: "Dhanmondi",
  street: "House 12, Road 5",
};

export const DEMO_CUSTOMERS: readonly MockCustomer[] = [
  FALLBACK,
  {
    name: "Nusrat Jahan",
    divisionCode: "dhaka",
    districtCode: "dhaka",
    area: "Uttara",
    street: "House 8, Road 14, Sector 7",
  },
  {
    name: "Mahmud Karim",
    divisionCode: "dhaka",
    districtCode: "gazipur",
    area: "Tongi",
    street: "College Road 21",
  },
  {
    name: "Sharmin Akhter",
    divisionCode: "chattogram",
    districtCode: "chattogram",
    area: "Agrabad",
    street: "Access Road 40",
  },
  {
    name: "Rezaul Alam",
    divisionCode: "sylhet",
    districtCode: "sylhet",
    area: "Zindabazar",
    street: "Bondor Road 3",
  },
  {
    name: "Tania Sultana",
    divisionCode: "khulna",
    districtCode: "khulna",
    area: "Sonadanga",
    street: "Main Road 17",
  },
];
