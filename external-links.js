// Keep third-party resources separate from the toolkit's own navigation.
function configureExternalLink(anchor, base = document.baseURI) {
  const destination = new URL(anchor.href, base);
  const current = new URL(base);
  const toolkitHosts = new Set([
    'justicewithoutbarriers.com',
    'www.justicewithoutbarriers.com',
    'openjustice-toolkit.nabeel-kayani.chatgpt.site',
    'kayanilaw.github.io'
  ]);
  if (
    /^https?:$/.test(destination.protocol) &&
    destination.origin !== current.origin &&
    !toolkitHosts.has(destination.hostname)
  ) {
    anchor.target = '_blank';
    anchor.rel = [...new Set(['noopener', 'noreferrer', ...(anchor.rel || '').split(/\s+/).filter(Boolean)])].join(' ');
  }
  return anchor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = {configureExternalLink};
