// A saved address as a link: whatever is stored, it stays inside the admin.
export const favouriteHref = (href: string): `/admin/${string}` =>
  `/admin/${href.replace(/^\/admin\/?/, "")}`;
