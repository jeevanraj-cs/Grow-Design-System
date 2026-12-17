import type { InjectionKey, Ref } from 'vue'

export type GSideNavVariant = 'curve' | 'sharp' | 'tree'

export interface SideNavContext {
  collapsed: Ref<boolean>
  setCollapsed: (v: boolean) => void
}
/** Internal. Not exported from the package. */
export const sideNavKey: InjectionKey<SideNavContext> = Symbol('g-side-nav')
