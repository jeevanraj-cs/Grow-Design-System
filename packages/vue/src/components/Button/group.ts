import type { InjectionKey } from 'vue'
import type { GButtonSize } from './GButton.vue'

/** Internal: lets GButtonGroup give its buttons a shared size. Not exported from the package. */
export const buttonGroupKey: InjectionKey<{ size: () => GButtonSize }> = Symbol('g-button-group')
