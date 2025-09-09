import { type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";

// Props untuk reusable drawer
export type DrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  side?: "top" | "right" | "bottom" | "left";
};

// Reusable Drawer Component
export function ReusableDrawer({ open, onOpenChange, title, description, children, footer, size = "md", side = "right" }: DrawerProps) {
  // Map size to actual class names
  const sizeClass = {
    sm: "w-80",
    md: "w-[600px]",
    lg: "w-[800px]",
    xl: "w-[1140px]",
    full: "w-full",
  }[size];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side={side} className={`flex flex-col ${sizeClass}`}>
        <SheetHeader className="text-start">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-6">{children}</div>

        <SheetFooter className="gap-2">
          {footer || (
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function DrawerFormFooter({ onSubmitText = "Save changes" }: { onSubmitText?: string }) {
  return (
    <>
      <SheetClose asChild>
        <Button variant="outline">Close</Button>
      </SheetClose>
      <Button type="submit">{onSubmitText}</Button>
    </>
  );
}
