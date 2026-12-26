import { BasicsDetails } from "./basics/BasicsDetails";
import { BasicsPlace } from "./basics/BasicsPlace";
import { BasicsText } from "./basics/BasicsText";
import type { BasicsTabProps } from "@/types/components/pages/admin-product-basics";

// Two columns on a desktop (D-310): what the product is, and whether and where the shop shows it.
export function BasicsTab(all: BasicsTabProps) {
  const { shopHref, withDetails, planned, ...props } = all;
  const none = { value: "", label: props.t.productEditor.fields.none };
  return (
    <div className="grid items-start gap-5 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
        <BasicsText {...props} none={none} />
        {withDetails ? (
          <BasicsDetails
            choices={props.choices}
            none={none}
            t={props.t.productEditor}
          />
        ) : null}
      </div>
      <BasicsPlace
        {...props}
        none={none}
        shopHref={shopHref}
        planned={planned}
      />
    </div>
  );
}
