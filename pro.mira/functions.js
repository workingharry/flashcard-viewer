// Sandboxed functions for the Flashcards plugin.
// `noop` is the target of the "Shuffle deck" command: the visible viewer page
// listens with space.ui.onCommand("shuffle") and reshuffles its own order.
export async function noop() {
  return { ok: true };
}
