"use client";

import { DrawerDemo } from "./DrawerDemo";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { DRAWER_SIDES } from "@/constants/ui/variants";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

export function DialogDemos({ copy }: PreviewSectionContentProps) {
  const center = useDisclosure();
  const mobile = useDisclosure();

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={center.onOpen}>
        {copy.openModal}
      </Button>
      <Button variant="outline" onClick={mobile.onOpen}>
        {copy.openModal} (full screen)
      </Button>
      {DRAWER_SIDES.map((side) => (
        <DrawerDemo key={side} side={side} copy={copy} />
      ))}
      <DrawerDemo side="auto" long copy={copy} />
      <Modal
        open={center.open}
        onClose={center.onClose}
        title={copy.sizeGuide}
        closeLabel={copy.close}
      >
        <p className="text-sm">{copy.modalText}</p>
      </Modal>
      <Modal
        open={mobile.open}
        onClose={mobile.onClose}
        title={copy.sizeGuide}
        closeLabel={copy.close}
        variant="fullscreen-mobile"
        footer={
          <Button fullWidth onClick={mobile.onClose}>
            {copy.save}
          </Button>
        }
      >
        <p className="text-sm">{copy.modalText}</p>
      </Modal>
    </div>
  );
}
