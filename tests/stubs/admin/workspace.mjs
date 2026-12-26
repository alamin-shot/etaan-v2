import { ok, refuse } from "./answer.mjs";

const SPACES = {};
const spaceOf = ({ role }) =>
  (SPACES[role] ??= { favourites: [], hidden: [], views: {} });

// Favourites, menu and saved views of an account (BACKEND-ADMIN §23).
export const WORKSPACE = {
  "GET /me/workspace": ({ staff }) => ok(spaceOf(staff)),
  "PUT /me/workspace": ({ staff, body: { views, ...body } }) => {
    if (body.favourites?.length > 12) return refuse(422, "WORKSPACE_FULL");
    const space = spaceOf(staff);
    Object.assign(space, body);
    Object.assign(space.views, views);
    return ok(space);
  },
};
