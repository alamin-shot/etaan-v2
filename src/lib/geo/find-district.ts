import { DISTRICTS } from "@/constants/geo/districts";
import { DIVISIONS } from "@/constants/geo/divisions";

// A district of that division, or undefined when the two do not belong together.
export const findDistrict = (division: string, district: string) =>
  DISTRICTS.find(
    (item) => item.code === district && item.division === division,
  );

// "Gazipur, Dhaka" for showing an address; one name when both are the same.
export function regionName(division: string, district: string) {
  const names = [
    findDistrict(division, district)?.name,
    DIVISIONS.find((item) => item.code === division)?.name,
  ];
  return [...new Set(names.filter(Boolean))].join(", ");
}
