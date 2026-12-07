import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core'
import { prideflagState, type FlagName, type Orientation } from './core'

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
    '[attr.data-flag]': 'flag()',
    '[attr.data-orientation]': 'state().orientation',
    '[attr.role]': 'state().aria.role ?? null',
    '[attr.aria-label]': "state().aria['aria-label'] ?? null",
    '[attr.aria-hidden]': "state().aria['aria-hidden'] ?? null",
    '[style.background]': 'state().background ?? null',
  },
})
export class Prideflag {
  readonly flag = input.required<FlagName>()
  readonly orientation = input<Orientation>('horizontal')
  /** Accessible name. Without it the flag is treated as decorative. */
  readonly label = input<string | undefined>(undefined)

  protected readonly state = computed(() =>
    prideflagState({ flag: this.flag(), orientation: this.orientation(), label: this.label() }),
  )
}
