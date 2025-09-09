import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ModalContentType } from "..";

interface ButtonContentActionsProps {
  onOpenModal: (modalType: ModalContentType) => void;
}

export function ButtonContentActions({ onOpenModal }: ButtonContentActionsProps) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" className="space-x-1" onClick={() => onOpenModal("update")}>
        <span>Import</span>
        <Download size={18} />
      </Button>
      <Button className="space-x-1" onClick={() => onOpenModal("create")}>
        <span>Create</span>
        <Plus size={18} />
      </Button>
    </div>
  );
}
