// Characters a colour never needs. Rejecting them keeps a colour from adding other CSS or SVG.
const UNSAFE_COLOUR = /[;:{}<>"'\\]|^\s*$/

export function isSafeColour(colour: unknown): colour is string {
  return typeof colour === 'string' && !UNSAFE_COLOUR.test(colour)
}
