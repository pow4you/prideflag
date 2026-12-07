import { ref } from 'vue'

/** Result of the last copy, shown in the page's status line (an aria-live region). */
export const copyStatus = ref<{ text: string; ok: boolean } | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

/** For pages where the async clipboard API is blocked: copies through a hidden textarea. */
function copyWithTextarea(text: string): boolean {
  const focused = document.activeElement as HTMLElement | null
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.append(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  focused?.focus()
  return ok
}

export async function copy(text: string, what: string): Promise<boolean> {
  let ok = false
  try {
    await navigator.clipboard.writeText(text)
    ok = true
  } catch {
    ok = copyWithTextarea(text)
  }
  copyStatus.value = ok
    ? { text: `Copied ${what}`, ok }
    : { text: `Couldn't copy ${what}: the browser blocked clipboard access`, ok }
  clearTimeout(timer)
  timer = setTimeout(() => (copyStatus.value = null), 2500)
  return ok
}
