import type { InjectionKey } from 'vue'
import type { GAvatarSize } from './GAvatar.vue'

/** Internal: lets GAvatarGroup give its avatars a shared size. Not exported from the package. */
export const avatarGroupKey: InjectionKey<{ size: () => GAvatarSize }> = Symbol('g-avatar-group')
