// Mounts the Angular version inside the Vue demo page. The published package is partial-compiled;
// loading @angular/compiler lets it compile in the browser, which stands in for an Angular app build.
import '@angular/compiler'
import { Component, createComponent, provideZonelessChangeDetection, signal, type ApplicationRef } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { Prideflag } from '@prideflag/angular'
import type { IslandProps } from './islands'

let app: Promise<ApplicationRef> | undefined
let parents = 0

export async function mountAngular(host: HTMLElement, props: IslandProps, cls: string) {
  app ??= createApplication({ providers: [provideZonelessChangeDetection()] })
  const inputs = {
    flag: signal(props.flag),
    orientation: signal(props.orientation),
    label: signal(props.label),
    pattern: signal(props.pattern),
    mirror: signal(props.mirror),
    repeat: signal(props.repeat),
    start: signal(props.start),
  }
  // Decorator called as a function, so the demo needs no decorator compilation.
  const Parent = Component({
    selector: `pf-demo-${++parents}`,
    imports: [Prideflag],
    template: `<prideflag class="${cls}" [flag]="i.flag()" [orientation]="i.orientation()" [label]="i.label()" [pattern]="i.pattern()" [mirror]="i.mirror()" [repeat]="i.repeat()" [start]="i.start()"></prideflag>`,
  })(
    class {
      i = inputs
    },
  )
  const ref = createComponent(Parent, { environmentInjector: (await app).injector, hostElement: host })
  ref.changeDetectorRef.detectChanges()
  return {
    update(next: IslandProps) {
      inputs.flag.set(next.flag)
      inputs.orientation.set(next.orientation)
      inputs.label.set(next.label)
      inputs.pattern.set(next.pattern)
      inputs.mirror.set(next.mirror)
      inputs.repeat.set(next.repeat)
      inputs.start.set(next.start)
      ref.changeDetectorRef.detectChanges()
    },
    unmount: () => ref.destroy(),
  }
}
