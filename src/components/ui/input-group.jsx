import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

function InputGroup({ className, ...props }) {
  return (
    <div
      data-slot="input-group"
      className={cn("relative flex w-full items-center", className)}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }) {
  return (
    <Input
      data-slot="input-group-input"
      className={cn("pr-10", className)}
      {...props}
    />
  )
}

function InputGroupAddon({ className, align = "inline-end", ...props }) {
  return (
    <div
      data-slot="input-group-addon"
      className={cn(
        "absolute top-1/2 -translate-y-1/2 text-muted-foreground",
        align === "inline-start" ? "left-3" : "right-3",
        className
      )}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupInput }