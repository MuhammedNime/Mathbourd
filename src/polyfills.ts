// Runtime polyfills for older Android WebViews & Tablet Browsers (Chrome 70+)

const g: Record<string, any> =
  typeof globalThis !== 'undefined'
    ? globalThis
    : typeof window !== 'undefined'
    ? window
    : typeof self !== 'undefined'
    ? self
    : {};

if (typeof (g as any).globalThis === 'undefined') {
  (g as any).globalThis = g;
}

if (typeof Object.hasOwn !== 'function') {
  Object.defineProperty(Object, 'hasOwn', {
    value: (obj: object, prop: PropertyKey) =>
      Object.prototype.hasOwnProperty.call(obj, prop),
    configurable: true,
    writable: true,
  });
}

if (typeof Promise.withResolvers !== 'function') {
  (Promise as any).withResolvers = function withResolvers<T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

if (typeof Array.prototype.at !== 'function') {
  Object.defineProperty(Array.prototype, 'at', {
    value: function at(this: unknown[], n: number) {
      const len = this.length;
      const k = Math.trunc(n) || 0;
      const idx = k >= 0 ? k : len + k;
      if (idx < 0 || idx >= len) return undefined;
      return this[idx];
    },
    configurable: true,
    writable: true,
  });
}

if (typeof String.prototype.at !== 'function') {
  Object.defineProperty(String.prototype, 'at', {
    value: function at(this: string, n: number) {
      const len = this.length;
      const k = Math.trunc(n) || 0;
      const idx = k >= 0 ? k : len + k;
      if (idx < 0 || idx >= len) return undefined;
      return this.charAt(idx);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).findLast !== 'function') {
  Object.defineProperty(Array.prototype, 'findLast', {
    value: function findLast<T>(
      this: T[],
      predicate: (value: T, index: number, obj: T[]) => boolean,
      thisArg?: unknown
    ) {
      for (let i = this.length - 1; i >= 0; i--) {
        if (predicate.call(thisArg, this[i], i, this)) return this[i];
      }
      return undefined;
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).findLastIndex !== 'function') {
  Object.defineProperty(Array.prototype, 'findLastIndex', {
    value: function findLastIndex<T>(
      this: T[],
      predicate: (value: T, index: number, obj: T[]) => boolean,
      thisArg?: unknown
    ) {
      for (let i = this.length - 1; i >= 0; i--) {
        if (predicate.call(thisArg, this[i], i, this)) return i;
      }
      return -1;
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).toSorted !== 'function') {
  Object.defineProperty(Array.prototype, 'toSorted', {
    value: function toSorted<T>(this: T[], compareFn?: (a: T, b: T) => number) {
      return [...this].sort(compareFn);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).toReversed !== 'function') {
  Object.defineProperty(Array.prototype, 'toReversed', {
    value: function toReversed<T>(this: T[]) {
      return [...this].reverse();
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Map.prototype as any).getOrInsert !== 'function') {
  Object.defineProperty(Map.prototype, 'getOrInsert', {
    value: function getOrInsert<K, V>(this: Map<K, V>, key: K, defaultValue: V) {
      if (this.has(key)) return this.get(key);
      this.set(key, defaultValue);
      return defaultValue;
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Map.prototype as any).getOrInsertComputed !== 'function') {
  Object.defineProperty(Map.prototype, 'getOrInsertComputed', {
    value: function getOrInsertComputed<K, V>(
      this: Map<K, V>,
      key: K,
      callback: (key: K) => V
    ) {
      if (this.has(key)) return this.get(key);
      const val = callback(key);
      this.set(key, val);
      return val;
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Uint8Array as any).fromBase64 !== 'function') {
  (Uint8Array as any).fromBase64 = function fromBase64(b64: string) {
    const clean = b64.replace(/[\r\n\s]/g, '').replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(clean);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  };
}

if (typeof (Uint8Array.prototype as any).toBase64 !== 'function') {
  Object.defineProperty(Uint8Array.prototype, 'toBase64', {
    value: function toBase64(this: Uint8Array) {
      let bin = '';
      const chunk = 0x8000;
      for (let i = 0; i < this.length; i += chunk) {
        bin += String.fromCharCode(...this.subarray(i, i + chunk));
      }
      return btoa(bin);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof g.structuredClone !== 'function') {
  const cloneAny = (val: any, seen = new WeakMap()): any => {
    if (val === null || typeof val !== 'object') return val;
    if (seen.has(val)) return seen.get(val);
    if (val instanceof Date) return new Date(val.getTime());
    if (val instanceof RegExp) return new RegExp(val.source, val.flags);
    if (ArrayBuffer.isView(val)) {
      const Ctor = val.constructor as any;
      return new Ctor(val);
    }
    if (val instanceof ArrayBuffer) return val.slice(0);
    if (val instanceof Map) {
      const out = new Map();
      seen.set(val, out);
      val.forEach((v, k) => out.set(cloneAny(k, seen), cloneAny(v, seen)));
      return out;
    }
    if (val instanceof Set) {
      const out = new Set();
      seen.set(val, out);
      val.forEach((v) => out.add(cloneAny(v, seen)));
      return out;
    }
    if (Array.isArray(val)) {
      const out: any[] = [];
      seen.set(val, out);
      for (let i = 0; i < val.length; i++) out[i] = cloneAny(val[i], seen);
      return out;
    }
    const out: Record<string, any> = {};
    seen.set(val, out);
    for (const k of Object.keys(val)) {
      out[k] = cloneAny(val[k], seen);
    }
    return out;
  };
  g.structuredClone = (val: any) => cloneAny(val);
}

if (typeof g.crypto !== 'undefined' && typeof g.crypto.randomUUID !== 'function') {
  try {
    Object.defineProperty(g.crypto, 'randomUUID', {
      value: () =>
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          const v = c === 'x' ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        }),
      configurable: true,
      writable: true,
    });
  } catch {
    // ignore read-only crypto in strict environments
  }
}

if (typeof Element !== 'undefined' && typeof Element.prototype.replaceChildren !== 'function') {
  Element.prototype.replaceChildren = function replaceChildren(...nodes: (Node | string)[]) {
    while (this.firstChild) this.removeChild(this.firstChild);
    for (const n of nodes) {
      this.appendChild(typeof n === 'string' ? document.createTextNode(n) : n);
    }
  };
}

if (typeof (String.prototype as any).replaceAll !== 'function') {
  Object.defineProperty(String.prototype, 'replaceAll', {
    value: function replaceAll(
      this: string,
      search: string | RegExp,
      replacement: string | ((substring: string, ...args: any[]) => string)
    ) {
      if (search instanceof RegExp) {
        if (!search.global) {
          throw new TypeError('String.prototype.replaceAll called with a non-global RegExp');
        }
        return this.replace(search, replacement as any);
      }
      return this.split(String(search)).join(String(replacement));
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).flat !== 'function') {
  Object.defineProperty(Array.prototype, 'flat', {
    value: function flat(this: any[], depth = 1) {
      const flatten = (arr: any[], d: number): any[] =>
        d > 0
          ? arr.reduce(
              (acc, val) => acc.concat(Array.isArray(val) ? flatten(val, d - 1) : val),
              []
            )
          : arr.slice();
      return flatten(this, depth);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Array.prototype as any).flatMap !== 'function') {
  Object.defineProperty(Array.prototype, 'flatMap', {
    value: function flatMap(this: any[], cb: any, thisArg?: any) {
      return (this.map(cb, thisArg) as any).flat(1);
    },
    configurable: true,
    writable: true,
  });
}

if (typeof (Object as any).fromEntries !== 'function') {
  (Object as any).fromEntries = function fromEntries(entries: Iterable<[PropertyKey, any]>) {
    const obj: Record<PropertyKey, any> = {};
    for (const [k, v] of entries) {
      obj[k] = v;
    }
    return obj;
  };
}

if (typeof (Promise as any).allSettled !== 'function') {
  (Promise as any).allSettled = function allSettled(promises: Iterable<Promise<any>>) {
    return Promise.all(
      Array.from(promises).map((p) =>
        Promise.resolve(p).then(
          (value) => ({ status: 'fulfilled', value }),
          (reason) => ({ status: 'rejected', reason })
        )
      )
    );
  };
}

if (typeof (Promise.prototype as any).finally !== 'function') {
  (Promise.prototype as any).finally = function finallyPolyfill(
    this: Promise<any>,
    onFinally?: () => void
  ) {
    const P = this.constructor as PromiseConstructor;
    return this.then(
      (value) => P.resolve(onFinally ? onFinally() : undefined).then(() => value),
      (reason) =>
        P.resolve(onFinally ? onFinally() : undefined).then(() => {
          throw reason;
        })
    );
  };
}

if (typeof (g as any).ResizeObserver === 'undefined' && typeof window !== 'undefined') {
  (g as any).ResizeObserver = class ResizeObserverFallback {
    private cb: () => void;
    private handler: () => void;
    constructor(cb: () => void) {
      this.cb = cb;
      this.handler = () => this.cb();
    }
    observe() {
      window.addEventListener('resize', this.handler);
      window.setTimeout(this.handler, 60);
    }
    unobserve() {
      window.removeEventListener('resize', this.handler);
    }
    disconnect() {
      window.removeEventListener('resize', this.handler);
    }
  };
}

