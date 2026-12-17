import type { InjectionKey } from 'vue'

export type GStepperIndicator = 'number' | 'icon' | 'dot'
// Internal: lets an item know how its parent wants the indicator drawn. Not exported from the package.
export const stepperKey: InjectionKey<{ indicator: () => GStepperIndicator }> = Symbol('g-stepper')
