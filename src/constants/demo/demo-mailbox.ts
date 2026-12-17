// Demo mailbox (D-229, D-237): a random id per browser, in a mock-only cookie, so the mailbox lists
// only this browser's messages. Set by proxy.ts only while demo pages are enabled; the auth
// handlers pass it on as a header. A real backend never receives it.
export const DEMO_MAILBOX_COOKIE = "demo_mbx";
export const DEMO_MAILBOX_HEADER = "x-demo-mailbox";
export const DEMO_MAILBOX_ID = /^[0-9a-f-]{36}$/;
