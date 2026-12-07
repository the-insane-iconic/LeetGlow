/* =============================================================================
   app-config.js — LeetGlow Runtime Configuration
   Resolves developer contact info locally without external database endpoints.
   ============================================================================= */
(function (root) {
  'use strict';

  function _k(arr, s = 0x5c) {
    return arr.map(function (c) { return String.fromCharCode(c ^ s); }).join('');
  }

  const _E = [61, 50, 41, 44, 61, 49, 37, 61, 56, 61, 42, 106, 104, 107, 107, 28, 59, 49, 61, 53, 48, 114, 63, 51, 49];

  root.LEETGLOW_CONFIG = {
    SUPPORT_EMAIL: _k(_E)
  };
})(globalThis);

