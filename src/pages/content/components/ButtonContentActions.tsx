import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonContentActions({ setOpen }: { setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" className="space-x-1" onClick={() => setOpen(true)}>
        <span>Import</span> <Download size={18} />
      </Button>
      <Button className="space-x-1" onClick={() => setOpen(true)}>
        <span>Create</span> <Plus size={18} />
      </Button>
    </div>
  );
}
