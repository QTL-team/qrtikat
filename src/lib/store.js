// Storage, undo history, and file/clipboard helpers.
const PREFIX = 'tikat:';

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function clear(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* storage unavailable: nothing to clear */
  }
}

// `limit` is the most snapshots kept, including the current one.
export function makeHistory(initial, limit = 60) {
  const clone = (s) => structuredClone(s);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let stack = [clone(initial)];
  let i = 0;

  return {
    get: () => clone(stack[i]),
    push(state) {
      const next = clone(state);
      if (same(next, stack[i])) return;
      stack = stack.slice(0, i + 1);
      stack.push(next);
      if (stack.length > limit) stack.shift();
      i = stack.length - 1;
    },
    undo() {
      if (i > 0) i--;
      return clone(stack[i]);
    },
    redo() {
      if (i < stack.length - 1) i++;
      return clone(stack[i]);
    },
    canUndo: () => i > 0,
    canRedo: () => i < stack.length - 1,
  };
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function shareFile(blob, filename, text) {
  const nav = globalThis.navigator;
  try {
    const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
    if (!nav?.canShare?.({ files: [file] })) return 'unsupported';
    await nav.share({ files: [file], text });
    return 'shared';
  } catch (err) {
    if (err?.name === 'AbortError') return 'cancelled';
    return 'unsupported';
  }
}

// Pass the promise straight through: Safari requires the clipboard write to start inside the user gesture.
export async function copyImage(blobPromise) {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blobPromise })]);
    return true;
  } catch {
    return false;
  }
}
