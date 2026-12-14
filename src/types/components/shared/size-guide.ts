import type { SizeGuide, SizeGuideMeasurement } from "@/types/api/catalog";
import type { SizeDiagram } from "@/types/catalog/size-guide";
import type { Locale } from "@/types/i18n/locale";
import type { Messages } from "@/types/i18n/messages";

export type SizeGuidePanelProps = { guide: SizeGuide; locale: Locale };

export type SizeMeasurementsProps = SizeGuidePanelProps & {
  labels: Pick<
    Messages["product"],
    "selectSize" | "measurements" | "measurementsOf" | "cm" | "inch"
  >;
};

export type MeasurementTableProps = SizeMeasurementsProps & {
  size: SizeGuide["sizes"][number];
};

export type GarmentDiagramProps = {
  diagram: SizeDiagram;
  measurements: readonly SizeGuideMeasurement[];
  label: string;
};
