import { computed, inject, type ComputedRef, type InjectionKey } from 'vue'

/** Internal: GFormControl tells the field inside it its id, description ids and error state. Not exported from the package. */
export interface FormControlContext {
  id: string
  describedBy: ComputedRef<string | undefined>
  invalid: ComputedRef<boolean>
}
export const formControlKey: InjectionKey<FormControlContext> = Symbol('g-form-control')

/** For GInput / GTextarea / GSearchbar: the attributes and error state they get from a surrounding GFormControl. */
export function useFormControlField(invalidProp: () => boolean) {
  const ctx = inject(formControlKey, null)
  return {
    ctxAttrs: computed(() => (ctx ? { id: ctx.id, 'aria-describedby': ctx.describedBy.value } : {})),
    invalid: computed(() => invalidProp() || !!ctx?.invalid.value),
  }
}
