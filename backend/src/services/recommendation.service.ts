export function recommendProducts(input: { recentSearches: string[]; purchasedCategories: string[] }) {
  const signals = [...input.recentSearches, ...input.purchasedCategories].join(' ').toLowerCase();
  if (signals.includes('audio')) return ['aero-headset', 'smart-speaker-pro'];
  if (signals.includes('fashion')) return ['quantum-jacket', 'neural-sneakers'];
  return ['neural-sneakers', 'aero-headset'];
}
