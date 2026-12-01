const ANCHOR = /(<a\b[^>]*>[\s\S]*?<\/a>)/;
const CODE = /<code\b[^>]*>([^<]+)<\/code>/g;

export const linkPages = (html: string, routes: ReadonlyMap<string, string>): string =>
  html
    .split(ANCHOR)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part.replace(CODE, (whole: string, text: string) => {
            const route = routes.get(text);
            return route === undefined ? whole : `<a href="${route}">${whole}</a>`;
          }),
    )
    .join("");
