import { orders } from "../admin/orders.mjs";

const DAY = 86_400_000;
const NEW = [
  ["placed", "Nadia Islam", "+8801711000011"],
  ["placed", "Tanvir Hasan", "+8801711000012"],
  ["confirmed", "Sumaiya Akter", "+8801711000013"],
  ["packed", "Imran Hossain", "+8801711000014"],
  ["shipped", "Farhana Rahman", "+8801711000015"],
  ["delivery_failed", "Arif Chowdhury", "+8801711000016"],
];
const SOURCES = ["web", "facebook", "phone", "whatsapp"];
const CALL = {
  id: "call-1",
  at: new Date(Date.now() - 3_600_000).toISOString(),
  author: "Test Support",
  result: "no_answer",
  callAt: null,
  note: "Rang twice.",
};
const WAY = ["placed", "confirmed", "packed", "shipped", "delivery_failed"];

// One order in every state, so each tab of the preview shows something. Made-up people.
export function addPreviewOrders() {
  const [sample] = orders;
  const extra = NEW.map(([delivery, name, phone], index) => {
    const at = new Date(Date.now() - (index + 1) * DAY).toISOString();
    const taken = WAY.slice(0, WAY.indexOf(delivery) + 1);
    return {
      ...structuredClone(sample),
      id: `ord_new_${index + 1}`,
      number: `ET-2001000${index + 1}`,
      placedAt: at,
      status: { delivery, money: "due" },
      timeline: taken.map((status) => ({ status, at })),
      address: { ...sample.address, name, phone },
      customer: { id: "cus_rafi", refused: 0, blocked: false },
      source: SOURCES[index % SOURCES.length],
      tags: index === 1 ? ["gift", "urgent"] : [],
      calls: index === 1 ? [CALL] : [],
    };
  });
  orders.unshift(...extra);
}
