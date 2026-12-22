// Use the same folding for the server's search index and the visitor's query.
export function normalizeSearch(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const stopWords = new Set(["la", "en", "de", "in", "the", "and", "y"]);

export function searchTerms(query: string) {
  return normalizeSearch(query)
    .split(/\s+/)
    .filter((word) => word && !stopWords.has(word));
}
