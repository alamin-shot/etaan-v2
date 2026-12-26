import { Suspense } from "react";

import { FavouriteButton } from "./FavouriteButton";
import { NewMenu } from "./NewMenu";
import { NEW_ITEMS } from "@/config/admin/new-items";
import { allowedItems } from "@/lib/admin/allowed-items";
import { uiText } from "@/lib/admin/ui-text";
import type { AdminShellProps } from "@/types/components/layout/admin";

// The star for this page, and "New".
export function TopbarTools({ staff, workspace, t, tools }: AdminShellProps) {
  return (
    <>
      {workspace ? (
        <Suspense>
          <FavouriteButton
            favourites={workspace.favourites}
            t={tools.favourites}
            problems={tools.views}
            ui={uiText(t)}
          />
        </Suspense>
      ) : null}
      <NewMenu
        items={allowedItems(NEW_ITEMS, staff.permissions).map(
          ({ id, href }) => ({ id, href }),
        )}
        t={tools.create}
      />
    </>
  );
}
