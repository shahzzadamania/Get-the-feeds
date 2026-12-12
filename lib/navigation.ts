/** Every replay screen is bundled together: no route request is needed to continue offline. */
export function replayNavigate(href: string) {
  window.history.pushState(null, "", href);
  window.scrollTo(0, 0);
}
