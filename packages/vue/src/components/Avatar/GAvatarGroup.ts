import { Comment, Fragment, defineComponent, h, provide } from 'vue'
import type { PropType, VNode } from 'vue'
import GAvatar from './GAvatar.vue'
import type { GAvatarSize } from './GAvatar.vue'
import { avatarGroupKey } from './group'

export type GAvatarGroupLayout = 'stacked' | 'spaced'

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap((n) => (n.type === Fragment ? flatten(n.children as VNode[]) : n.type === Comment ? [] : [n]))
}

export default defineComponent({
  name: 'GAvatarGroup',
  props: {
    layout: { type: String as PropType<GAvatarGroupLayout>, default: 'stacked' },
    size: { type: String as PropType<GAvatarSize>, default: 'md' },
    max: { type: Number, default: undefined },
    ariaLabel: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    provide(avatarGroupKey, { size: () => props.size })
    return () => {
      const all = flatten(slots.default?.() ?? [])
      const shown = props.max !== undefined && all.length > props.max ? all.slice(0, props.max) : all
      const rest = all.length - shown.length
      return h(
        'div',
        { class: ['g-avatar-group', `g-avatar-group--${props.layout}`], role: 'group', 'aria-label': props.ariaLabel },
        [
          ...shown,
          rest > 0 ? h(GAvatar, { role: 'img', 'aria-label': `${rest} more`, class: 'g-avatar-group__overflow' }, () => `+${rest}`) : null,
        ],
      )
    }
  },
})
