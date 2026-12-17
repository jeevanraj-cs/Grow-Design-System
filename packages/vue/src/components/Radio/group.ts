import type { InjectionKey } from 'vue'
import type { GControlSize } from '../Checkbox'

/** Internal: lets GRadioGroup give its radios a shared size. Not exported from the package. */
export const radioGroupKey: InjectionKey<{ size: () => GControlSize }> = Symbol('g-radio-group')
