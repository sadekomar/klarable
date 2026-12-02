import type { ProductSlug } from "@/lib/products";
import { FieldPhone } from "./field-phone";
import { CrmBoard } from "./crm-board";
import { OfficeRegister } from "./office-register";

/** The example screen for each product. */
export function ProductMock({ slug, className = "" }: { slug: ProductSlug; className?: string }) {
  if (slug === "field")
    return (
      <div className={`mx-auto w-full max-w-[380px] ${className}`}>
        <FieldPhone />
      </div>
    );
  if (slug === "crm")
    return (
      <div className={`w-full overflow-x-auto ${className}`}>
        <CrmBoard />
      </div>
    );
  return <OfficeRegister className={className} />;
}
