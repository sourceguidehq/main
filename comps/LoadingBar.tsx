/** Seen wherever the page is scrolled to, also when no results are. */
export default function LoadingBar() {
  return <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-brand" />;
}
