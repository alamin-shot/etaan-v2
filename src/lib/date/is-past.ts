// Is this moment over?
export const isPast = (iso: string) => new Date(iso).getTime() <= Date.now();
