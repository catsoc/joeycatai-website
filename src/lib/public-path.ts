export function cleanPublicPathname(pathname: string): string {
  const withoutIndex = pathname.replace(/\/index\.html$/, '');
  const withoutHtml = withoutIndex.replace(/\.html$/, '');
  return withoutHtml || '/';
}
