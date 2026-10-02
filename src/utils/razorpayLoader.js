/**
 * Razorpay Checkout SDK Loader
 * - Singleton promise to prevent multiple <script> tags or redundant network requests.
 * - Deduplication via DOM check.
 * - Timeout handling for slow connections or ad-blockers.
 * - Clean retry mechanism on failure.
 */

let cachedScriptPromise = null;

export function loadRazorpaySDK(timeoutMs = 12000) {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  // If already loaded in window, resolve immediately
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  // Return existing in-flight request if already loading
  if (cachedScriptPromise) {
    return cachedScriptPromise;
  }

  cachedScriptPromise = new Promise((resolve) => {
    // Check if script tag already exists in DOM
    const existingScript = document.getElementById('razorpay-checkout-script');
    if (existingScript) {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      existingScript.addEventListener('load', () => resolve(true), { once: true });
      existingScript.addEventListener(
        'error',
        () => {
          cachedScriptPromise = null;
          resolve(false);
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.id = 'razorpay-checkout-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;

    let timer = null;

    const cleanup = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    timer = setTimeout(() => {
      cleanup();
      // On timeout, remove the hung script tag and allow retry
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      cachedScriptPromise = null;
      resolve(false);
    }, timeoutMs);

    script.onload = () => {
      cleanup();
      resolve(Boolean(window.Razorpay));
    };

    script.onerror = () => {
      cleanup();
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      cachedScriptPromise = null;
      resolve(false);
    };

    document.head.appendChild(script);
  });

  return cachedScriptPromise;
}
