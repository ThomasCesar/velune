import type { Brand } from "@customTypes/brands";
import { cn } from "cn";
/**
 * -----------------------------------------------------
 * Displays the logo of a brand
 */
export default function BrandLogo({ brand, className, ...props }: { brand: Brand } & React.ComponentProps<"div">) {
  if (brand.logo) {
    return (
      <div
        className={cn("bg-white p-1 inline-block h-auto max-h-full max-w-30 rounded-sm", className)}
        {...props}
      >
        <img src={brand.logo} className="w-full h-full object-cover" />
      </div>
    )
  }
  return <>{brand.name}</>
}