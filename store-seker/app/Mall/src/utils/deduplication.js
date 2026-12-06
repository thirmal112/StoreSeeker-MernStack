export function deduplicateStoresByName(stores) {
  const seen = new Set();
  return stores.filter(store => {
    const name = store.name?.toLowerCase()?.trim();
    if (!name || seen.has(name)) {
      return false;
    }
    seen.add(name);
    return true;
  });
}
