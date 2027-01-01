/* El perfil del estudiante no se pone al día en una pestaña oculta. El vigía de la extensión siempre lo está,
   así que solo ahí (marco «la-vigia») la página se cree visible. En las pestañas normales no cambia nada. */
if (window.name === 'la-vigia' && window.top !== window) {
  Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get: () => 'visible' });
  Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get: () => false });
}
