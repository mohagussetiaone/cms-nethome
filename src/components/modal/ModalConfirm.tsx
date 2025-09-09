import { cn } from "@/lib/utils";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { type ReactNode } from "react";

type ModalConfirmProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  cancelText?: string;
  confirmText?: ReactNode;
  confirmVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  cancelVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  onConfirm: () => void;
  onCancel?: () => void;
  disabled?: boolean;
  loading?: boolean;
  showCancel?: boolean;
  className?: string;
  contentClassName?: string;
  headerClassName?: string;
  footerClassName?: string;
  size?: "sm" | "md" | "lg" | "xl";
  children?: ReactNode;
  customFooter?: ReactNode;
};

export function ModalConfirm({
  open,
  onOpenChange,
  title,
  description,
  cancelText = "Cancel",
  confirmText = "Confirm",
  confirmVariant = "default",
  cancelVariant = "outline",
  onConfirm,
  onCancel,
  disabled = false,
  loading = false,
  showCancel = true,
  className,
  contentClassName,
  headerClassName,
  footerClassName,
  size = "md",
  children,
  customFooter,
}: ModalConfirmProps) {
  const handleCancel = () => {
    onCancel?.();
    onOpenChange(false);
  };

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  }[size];

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className={cn(sizeClasses, contentClassName)}>
        <AlertDialogHeader className={cn(headerClassName)}>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription asChild>
              <div>{description}</div>
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>

        {children && <div className={className}>{children}</div>}

        <AlertDialogFooter className={cn(footerClassName)}>
          {customFooter ? (
            customFooter
          ) : (
            <>
              {showCancel && (
                <Button variant={cancelVariant} onClick={handleCancel} disabled={loading}>
                  {cancelText}
                </Button>
              )}
              <Button variant={confirmVariant} onClick={onConfirm} disabled={disabled || loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {confirmText}
              </Button>
            </>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
