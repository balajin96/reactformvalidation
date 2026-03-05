import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

function Field({ className, ...props }) {
  return (
    <div data-slot="field" className={cn("grid gap-2", className)} {...props} />
  )
}

function FieldLabel({ className, ...props }) {
  return (
    <Label data-slot="field-label" className={cn(className)} {...props} />
  )
}

function FieldDescription({ className, ...props }) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Field, FieldDescription, FieldLabel }