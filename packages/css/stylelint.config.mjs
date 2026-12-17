// Components may only use var(--g-*) tokens (see docs/development-plan.md §6.2).
// Allowed raw values: 0, 1px hairlines, 100%, and 2px only in outline properties (focus ring).
export default {
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color'],
    'declaration-property-value-disallowed-list': {
      '/^(?!outline)/': [/(^|[^\w.-])(0px|[2-9]px|[1-9]\d+px|\d*\.\d+px)/],
      '/^outline/': [/(^|[^\w.-])(0px|[3-9]px|[1-9]\d+px|\d*\.\d+px)/],
    },
  },
};
