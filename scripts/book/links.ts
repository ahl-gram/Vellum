export const linkPages = (html: string, routes: ReadonlyMap<string, string>): string =>
  html.replace(/(?<!<a\b[^>]*>)<code\b[^>]*>([^<]+)<\/code>/g, (whole: string, text: string) => {
    const route = routes.get(text);
    return route === undefined ? whole : `<a href="${route}">${whole}</a>`;
  });
