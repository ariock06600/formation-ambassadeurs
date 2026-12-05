export interface IntroDecisionInput {
  hash: string;
  search: string;
  alreadySeen: boolean;
}

/**
 * Determines whether the Groupe Bouclier intro splash should be shown
 * before the portal landing page.
 */
export function shouldShowIntro({ hash, search, alreadySeen }: IntroDecisionInput): boolean {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') {
    return false;
  }
  if (alreadySeen) {
    return false;
  }
  const cleanHash = hash.replace(/^#\/?/, '').trim().toLowerCase();
  // Show intro only when landing on the root portal page
  return cleanHash === '';
}
