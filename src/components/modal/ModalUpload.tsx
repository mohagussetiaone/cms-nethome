import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { type ReactNode } from "react";

// Base schema yang bisa di-extend oleh consumer
export const baseFileSchema = z.object({
  file: z.instanceof(FileList).refine((files) => files.length > 0, {
    message: "Please upload a file",
  }),
});

export type BaseFileSchema = z.infer<typeof baseFileSchema>;

export type ImportDialogProps = {
  // Props untuk kontrol dialog
  open: boolean;
  onOpenChange: (open: boolean) => void;

  // Props untuk konten dan konfigurasi
  title: string;
  description: string;
  accept?: string;
  buttonText?: string;
  formSchema?: z.ZodSchema;
  onSubmit: (data: any) => void;

  // Props untuk kustomisasi UI
  dialogSize?: "sm" | "md" | "lg" | "xl" | "full";
  children?: ReactNode;
};

export function ImportDialog({ open, onOpenChange, title, description, accept = "text/csv", buttonText = "Import", onSubmit, dialogSize = "sm", children }: ImportDialogProps) {
  const form = useForm<BaseFileSchema>({
    resolver: zodResolver(baseFileSchema),
    defaultValues: { file: undefined },
  });

  const fileRef = form.register("file");

  const handleSubmit = (data: BaseFileSchema) => {
    onSubmit(data);
    onOpenChange(false);
  };

  const sizeClass = {
    sm: "sm:max-w-sm",
    md: "sm:max-w-md",
    lg: "sm:max-w-lg",
    xl: "sm:max-w-xl",
    full: "sm:max-w-full",
  }[dialogSize];

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        onOpenChange(val);
        form.reset();
      }}
    >
      <DialogContent className={`gap-2 ${sizeClass}`}>
        <DialogHeader className="text-start">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form id="import-form" onSubmit={form.handleSubmit(handleSubmit)}>
            {children || (
              <FormField
                control={form.control}
                name="file"
                render={() => (
                  <FormItem className="my-2">
                    <FormLabel>File</FormLabel>
                    <FormControl>
                      <Input type="file" accept={accept} {...fileRef} className="h-8 py-0" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </form>
        </Form>

        <DialogFooter className="gap-2">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
          <Button type="submit" form="import-form">
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
