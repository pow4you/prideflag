// Runs the shared spec against the built package. Lives here so @angular/* resolve from this
// package's own toolchain. The partial-compiled dist/ is compiled at runtime by @angular/compiler,
// which stands in for the linker an Angular app build runs.
import '@angular/compiler'
import { Component, createComponent, provideZonelessChangeDetection, signal, type ApplicationRef } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { describe, expect, it } from 'vitest'
import { Prideflag } from '../dist/fesm2022/prideflag-angular.mjs'
import { runPrideflagSpec, type FlagProps } from '../../../test/spec'

let app: Promise<ApplicationRef> | undefined
const getApp = () => (app ??= createApplication({ providers: [provideZonelessChangeDetection()] }))

let parents = 0

/** Mounts the flag inside a parent template, as an app would, so class merging is real. */
async function mountFlag(props: FlagProps, className?: string, form: 'element' | 'attribute' = 'element') {
  const inputs = {
    flag: signal(props.flag),
    orientation: signal(props.orientation),
    label: signal(props.label),
    pattern: signal(props.pattern),
    mirror: signal(props.mirror),
    repeat: signal(props.repeat),
    start: signal(props.start),
  }
  const cls = className ? ` class="${className}"` : ''
  const bindings = '[flag]="i.flag()" [orientation]="i.orientation()" [label]="i.label()" [pattern]="i.pattern()" [mirror]="i.mirror()" [repeat]="i.repeat()" [start]="i.start()"'
  const template =
    form === 'element' ? `<prideflag${cls} ${bindings}></prideflag>` : `<div prideflag${cls} ${bindings}></div>`
  // Decorator called as a function, so the test needs no decorator compilation.
  const Parent = Component({ selector: `pf-parent-${++parents}`, imports: [Prideflag], template })(
    class {
      i = inputs
    },
  )
  const container = document.createElement('div')
  document.body.append(container)
  const ref = createComponent(Parent, { environmentInjector: (await getApp()).injector, hostElement: container })
  ref.changeDetectorRef.detectChanges()
  return {
    el: container.firstElementChild as HTMLElement,
    async update(next: Partial<FlagProps>) {
      for (const [key, value] of Object.entries(next)) inputs[key as keyof FlagProps].set(value as never)
      ref.changeDetectorRef.detectChanges()
    },
    unmount() {
      ref.destroy()
      container.remove()
    },
  }
}

runPrideflagSpec('angular', { mount: (props, className) => mountFlag(props, className) })

describe('angular only', () => {
  it('works as an attribute on a div', async () => {
    const m = await mountFlag({ flag: 'trans' }, 'h-5', 'attribute')
    expect(m.el.tagName).toBe('DIV')
    expect([...m.el.classList]).toEqual(expect.arrayContaining(['prideflag', 'h-5']))
    expect(m.el.style.background).not.toBe('')
    m.unmount()
  })
})
