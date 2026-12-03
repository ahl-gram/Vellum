export const addressWindow = (pathname: string, hash: string) => {
  const replaced: string[] = [];
  const timers: Array<() => void> = [];
  const location = { pathname, search: "", hash };
  const win = {
    location,
    history: {
      state: null,
      replaceState: (_data: unknown, _unused: string, url: string) => {
        replaced.push(url);
        location.hash = url.includes("#") ? url.slice(url.indexOf("#")) : "";
      },
    },
    setTimeout: (run: () => void) => timers.push(run),
  };
  return { win, replaced, timers };
};
