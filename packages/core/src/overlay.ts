import { isSafeColour } from './colour'
import type { Orientation } from './flags'

/**
 * Vector shapes drawn over the stripes, as SVG markup. Each layer has its own coordinates,
 * all measured in flag heights so shapes keep their proportions however wide the flag is:
 *
 * - `hoist`: anchored to the hoist (the edge on the left of the real flag). x is the distance
 *   from the hoist, y runs from 0 (top) to 1 (bottom). Up to x = 2 is shown. Triangles and chevrons.
 * - `center`: centred on the flag. x and y run from -0.5 to 0.5 across the height. Symbols.
 * - `full`: stretched over the whole flag, x and y from 0 to 1. For designs that span the
 *   flag's full width, such as the ally flag's chevron.
 *
 * Layers are drawn center over hoist over full over the stripes. `shapes` builds the markup;
 * any SVG markup works. Colours inside the markup must be literal colours: an SVG image can't
 * read the page's CSS variables.
 */
export interface FlagOverlay {
  hoist?: string
  center?: string
  full?: string
}

const num = (v: number) => String(+v.toFixed(4))

function fill(colour: string): string {
  if (!isSafeColour(colour)) throw new TypeError(`prideflag: not a usable colour: ${String(colour)}`)
  return colour
}

/** Builders for overlay markup. Coordinates are in flag heights (see FlagOverlay). */
export const shapes = {
  polygon(colour: string, points: readonly (readonly [number, number])[]): string {
    return `<polygon fill="${fill(colour)}" points="${points.map(([x, y]) => `${num(x)},${num(y)}`).join(' ')}"/>`
  },
  /**
   * A chevron or triangle at the hoist, pointing away from it: filled from the hoist up to two
   * edges that meet at (apex, 0.5) and cross the top and bottom edges at x = top. top 0 gives a
   * triangle with its base on the hoist; a negative top starts the edges on the hoist itself.
   * Stack several, outermost first, for bands like the Progress Pride flag.
   */
  chevron(colour: string, top: number, apex: number): string {
    return shapes.polygon(colour, [[-1, 0], [top, 0], [apex, 0.5], [top, 1], [-1, 1]])
  },
  circle(colour: string, cx: number, cy: number, r: number): string {
    return `<circle fill="${fill(colour)}" cx="${num(cx)}" cy="${num(cy)}" r="${num(r)}"/>`
  },
  /** A circle outline; r is measured to the middle of the line. */
  ring(colour: string, cx: number, cy: number, r: number, width: number): string {
    return `<circle fill="none" stroke="${fill(colour)}" stroke-width="${num(width)}" cx="${num(cx)}" cy="${num(cy)}" r="${num(r)}"/>`
  },
  /**
   * A segment of a ring around (cx, cy), between radii inner and outer (0 for a pie slice), from
   * angle `from` to `to` in degrees, clockwise from the top. Twelve of 30 degrees make a full ring.
   */
  sector(colour: string, cx: number, cy: number, inner: number, outer: number, from: number, to: number): string {
    const at = (r: number, deg: number) => {
      const a = (deg * Math.PI) / 180
      return `${num(cx + r * Math.sin(a))} ${num(cy - r * Math.cos(a))}`
    }
    const large = Math.abs(to - from) > 180 ? 1 : 0
    const outerArc = `M${at(outer, from)}A${num(outer)} ${num(outer)} 0 ${large} 1 ${at(outer, to)}`
    const innerArc = inner > 0 ? `L${at(inner, to)}A${num(inner)} ${num(inner)} 0 ${large} 0 ${at(inner, from)}` : `L${num(cx)} ${num(cy)}`
    return shapes.path(colour, `${outerArc}${innerArc}Z`)
  },
  /** Any SVG path, e.g. a symbol drawn in a vector editor and scaled to flag heights. */
  path(colour: string, d: string): string {
    if (/["<>]/.test(d)) throw new TypeError('prideflag: a path may not contain " < or >')
    return `<path fill="${fill(colour)}" d="${d}"/>`
  },
}

// Percent-encoded, with quotes and brackets too, so the markup can't end the url() early.
function svgUrl(attrs: string, body: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`
  const encoded = encodeURIComponent(svg).replace(/['()]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
  return `url('data:image/svg+xml,${encoded}')`
}

// Horizontal flags are the real flag turned a quarter anticlockwise: the top stripe goes to
// the left and the hoist to the bottom. In SVG terms (x, y) becomes (y, height - x).
const turn = (body: string, height: number) => `<g transform="matrix(0 -1 1 0 0 ${height})">${body}</g>`

/** CSS background layers for an overlay, topmost first, without the stripes. */
export function overlayLayers(overlay: FlagOverlay | undefined, orientation: Orientation = 'horizontal'): string[] {
  if (!overlay || typeof overlay !== 'object') return []
  const layers: string[] = []
  const vertical = orientation === 'vertical'
  const { center, hoist, full } = overlay
  if (typeof center === 'string' && center) {
    layers.push(
      vertical
        ? `${svgUrl('viewBox="-0.5 -0.5 1 1" width="100" height="100"', center)} center / auto 100% no-repeat`
        : `${svgUrl('viewBox="-0.5 -0.5 1 1" width="100" height="100"', turn(center, 0))} center / 100% auto no-repeat`,
    )
  }
  if (typeof hoist === 'string' && hoist) {
    layers.push(
      vertical
        ? `${svgUrl('viewBox="0 0 2 1" width="200" height="100"', hoist)} left center / auto 100% no-repeat`
        : `${svgUrl('viewBox="0 0 1 2" width="100" height="200"', turn(hoist, 2))} center bottom / 100% auto no-repeat`,
    )
  }
  if (typeof full === 'string' && full) {
    layers.push(
      `${svgUrl('viewBox="0 0 1 1" preserveAspectRatio="none"', vertical ? full : turn(full, 1))} 0 0 / 100% 100% no-repeat`,
    )
  }
  return layers
}
