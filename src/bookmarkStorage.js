const BOOKMARK_COUNT = 7;
const DEFAULT_URL = 'https://www.facebook.com/maria.drignei/?locale=ro_RO';

// Returns a full http(s) URL ("google.com" -> "https://google.com/"), or null if invalid
export function normalizeUrl(input) {
  const text = input.trim();
  const withProtocol = /^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(withProtocol);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

// An empty href makes an empty bookmark
export function createBookmark(index, href) {
  return {
    href,
    src: href ? `https://www.google.com/s2/favicons?domain=${new URL(href).hostname}&sz=128` : '',
    alt: `Bookmark ${index + 1}`,
  };
}

function loadBookmark(index) {
  try {
    const saved = JSON.parse(localStorage.getItem(`bookmark_${index + 1}`));
    if (typeof saved?.href === 'string') {
      return createBookmark(index, normalizeUrl(saved.href) ?? '');
    }
  } catch {
    // corrupted entry, use the default
  }
  return createBookmark(index, DEFAULT_URL);
}

export function loadBookmarks() {
  return Array.from({ length: BOOKMARK_COUNT }, (_, index) => loadBookmark(index));
}

export function saveBookmark(index, bookmark) {
  localStorage.setItem(`bookmark_${index + 1}`, JSON.stringify(bookmark));
}
