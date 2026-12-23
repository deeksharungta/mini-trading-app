// An address copied from a hosting site can end in a slash.
export const addressOf = (serverUrl: string, path: string) => serverUrl.replace(/\/$/, '') + path;
