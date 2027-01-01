const KEY = "booted"

/** The intro only plays once per browser session and never for reduced-motion visitors. */
export function shouldBoot() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    return !sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}

export function markBooted() {
  try {
    sessionStorage.setItem(KEY, "1")
  } catch {
    /* private mode: the intro simply plays again next time */
  }
}
