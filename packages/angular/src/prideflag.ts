import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input } from '@angular/core'
import { prideflagState, type CustomFlag, type FlagName, type FlagRatio, type Orientation, type Pattern } from './core'

/**
 * <prideflag flag="trans" class="h-5" />, or as an attribute: <div prideflag flag="trans"></div>.
 * The host element is the flag; size it with a class or style.
 */
@Component({
  selector: 'prideflag, [prideflag]',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A type selector loses to any class, so the page can still hide or restyle the flag.
  encapsulation: ViewEncapsulation.None,
  styles: 'prideflag { display: block; }',
  host: {
    class: 'prideflag',
    '[attr.data-flag]': 'state().name',
    '[attr.data-orientation]': 'state().orientation',
    '[attr.data-pattern]': "state().data['data-pattern'] ?? null",
    '[attr.data-mirror]': "state().data['data-mirror'] ?? null",
    '[attr.role]': 'state().aria.role ?? null',
    '[attr.aria-label]': "state().aria['aria-label'] ?? null",
    '[attr.aria-hidden]': "state().aria['aria-hidden'] ?? null",
    '[style.background]': 'state().background ?? null',
    '[style.aspect-ratio]': 'state().aspectRatio ?? null',
  },
})
export class Prideflag {
  /** A flag name, or a flag of your own. */
  readonly flag = input.required<FlagName | CustomFlag>()
  readonly orientation = input<Orientation>('horizontal')
  /** Accessible name. Without it the flag is treated as decorative. */
  readonly label = input<string | undefined>(undefined)
  /** stripes (default), conic or radial. */
  readonly pattern = input<Pattern>('stripes')
  /** Colours go out and back: first to last, then last to first. A bare `mirror` attribute works. */
  readonly mirror = input(false, { transform: booleanAttribute })
  /** Height to width, e.g. `2:3`. */
  readonly ratio = input<FlagRatio | undefined>(undefined)

  protected readonly state = computed(() =>
    prideflagState({
      flag: this.flag(),
      orientation: this.orientation(),
      label: this.label(),
      pattern: this.pattern(),
      mirror: this.mirror(),
      ratio: this.ratio(),
    }),
  )
}
