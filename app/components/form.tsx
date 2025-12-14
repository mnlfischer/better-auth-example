import { type BaseMetadata } from "@conform-to/react/future";
import {
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Field as ShadcnField,
  FieldError as ShadcnFieldError,
} from "~/components/ui/field";
import { Input } from "./ui/input";

// Define custom metadata properties that matches the type of our custom form components
function defineCustomMetadata<FieldShape, ErrorShape>(
  metadata: BaseMetadata<FieldShape, ErrorShape>
) {
  return {
    get inputProps() {
      return {
        id: metadata.id,
        name: metadata.name,
        defaultValue: metadata.defaultValue,
        "aria-describedby": metadata.ariaDescribedBy,
      } satisfies Partial<React.ComponentProps<"input">>;
    },
    get errorProps() {
      return {
        id: metadata.errorId,
      } satisfies Partial<React.ComponentProps<typeof FieldError>>;
    },
  };
}

// Extend the CustomMetadata interface with our UI component props
// This makes the custom metadata available on all field metadata objects
declare module "@conform-to/react/future" {
  interface CustomMetadata<FieldShape, ErrorShape>
    extends ReturnType<typeof defineCustomMetadata<FieldShape, ErrorShape>> {}
}

type FieldProps = {
  children: React.ReactNode;
  role?: string;
  ["aria-labelledby"]?: string;
};

function Field({
  role,
  children,
  "aria-labelledby": ariaLabelledby,
}: FieldProps) {
  return (
    <ShadcnField role={role} aria-labelledby={ariaLabelledby}>
      {children}
    </ShadcnField>
  );
}

export type FieldErrorProps = {
  id?: string;
  key?: React.Key;
  children: React.ReactNode;
};

function FieldError({ id, children }: FieldErrorProps) {
  return <ShadcnFieldError id={id}>{children}</ShadcnFieldError>;
}

export {
  defineCustomMetadata,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
};
