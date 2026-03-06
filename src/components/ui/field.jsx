import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

function Field({ className, ...props }) {
  return (
    <div data-slot="field" className={cn("gap-2 grid", className)} {...props} />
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
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export { Field, FieldDescription, FieldLabel }