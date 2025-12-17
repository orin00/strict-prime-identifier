/**
 * Hybrid prime number identifier with strict integer validation
 *
 * @param {string|number|bigint} input
 * @returns {[string|number, boolean]} [value, isPrime]
 */
function isP(input) {
  let val;

  // 1. Strict validation
  const isValid = function (v) {
    if (typeof v === 'bigint') return true;
    if (typeof v === 'number') return Number.isInteger(v);
    if (typeof v === 'string') return /^-?\d+$/.test(v.trim());
    return false;
  };

  if (!isValid(input)) return [input, false];

  // 2. Convert to BigInt
  try {
    val = BigInt(typeof input === 'string' ? input.trim() : input);
  } catch (_) {
    return [input, false];
  }

  // 3. Primality test (6k ± 1)
  const check = function (n) {
    if (n <= 1n) return false;
    if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;

    for (let i = 5n; i * i <= n; i += 6n) {
      if (n % i === 0n || n % (i + 2n) === 0n) return false;
    }
    return true;
  };

  const result = check(val);

  // 4. Type restoration
  const MAX = BigInt(Number.MAX_SAFE_INTEGER);
  if (val >= -MAX && val <= MAX) {
    return [Number(val), result];
  }

  return [val.toString() + 'n', result];
}

/* ===== Export ===== */

// Node.js (CommonJS)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isP;
}

// Browser (global)
if (typeof window !== 'undefined') {
  window.isP = isP;
}
