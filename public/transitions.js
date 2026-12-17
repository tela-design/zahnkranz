// Marks a cross-page view transition as "back" when the visitor used the
// back button, so transitions.css can slide the other way.
// Must load as a classic script in <head>: pagereveal fires before first paint.
addEventListener('pagereveal', (e) => {
  const nav = window.navigation;
  if (!e.viewTransition || !nav || !nav.activation) return;
  const { navigationType, from, entry } = nav.activation;
  const back = navigationType === 'traverse' && from && entry && from.index > entry.index;
  e.viewTransition.types.add(back ? 'back' : 'forward');
});
