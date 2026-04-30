export function dedupeArray(arr: any[], key?: string) {
  const seen = new Set();

  return arr.filter((item) => {
    const value = key ? item[key] : JSON.stringify(item);

    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}