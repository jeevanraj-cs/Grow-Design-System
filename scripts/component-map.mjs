// Which Figma layout values become component tokens.
//
// Read by scripts/figma-components-to-dtcg.mjs. Each component has groups; a group picks one
// variant of a Figma component set (`set` is the set name, or its node id when names repeat)
// and reads layout fields from layers in it.
//
//   token: [layerPath, field]   layerPath '' = the variant itself, '>Child>Grandchild' below it,
//                               suffix '#2' = second layer with that path.
//                               field: pt pr pb pl gap r (r0..r3 = one corner) sw h w minW
//   token: { variant: true }    the variant value as a number (e.g. Size=40 -> 40px)
//   token: { px: 8 }            fixed value (only when Figma has no layer for it; flagged)
//
// The token family (padding / gap / radius / icon-size / border-width) comes from the token name
// and decides which foundation scale a value is matched against. Everything else is plain px.
//
// `each` expands a group over variant values: key 'size-{v}' with where { Size: '{v}' }.

const sizes = ['28', '32', '36', '40', '44', '48', '56', '64'];
const SMLXL = ['S', 'M', 'L', 'XL'];

export default [
  {
    component: 'button',
    title: 'Button',
    page: 'Button',
    description: 'Text button. Size is the height in px (Figma "Button Base — Updated").',
    groups: [
      {
        each: { prop: 'Size', values: sizes, key: 'size-{v}' },
        set: 'Button Base — Updated',
        tokens: {
          height: { variant: true },
          'padding-y': ['', 'pt'],
          'padding-x': ['', 'pr'],
          gap: ['', 'gap'],
          radius: ['', 'r'],
          'icon-size': ['>icon-left', 'h'],
        },
      },
      {
        key: 'outlined',
        set: 'Button States — Updated',
        where: { Type: 'brand', Style: 'outlined', 'Button State': 'default' },
        tokens: { 'border-width': ['>Button Base', 'sw'] },
      },
    ],
  },
  {
    component: 'icon-button',
    title: 'Icon Button',
    page: 'Button',
    description: 'Square icon-only button. Size is the width and height in px.',
    groups: [
      {
        each: { prop: 'Size', values: sizes, key: 'size-{v}' },
        set: 'Icon Button Base — Updated',
        tokens: { size: { variant: true }, padding: ['', 'pt'], radius: ['', 'r'], 'icon-size': ['>icon', 'h'] },
      },
    ],
  },
  {
    component: 'button-group',
    title: 'Button Group',
    page: 'Button Group',
    description: 'Joined buttons. Inner corners are square; the outer corners use this radius.',
    groups: [{ key: 'base', set: 'Button Group', where: { Size: '40' }, tokens: { radius: ['', 'r'] } }],
  },
  {
    component: 'badge',
    title: 'Badge',
    page: 'Badges',
    description: 'Status label. Shape "rounded" swaps the radius for radius.full.',
    groups: [
      {
        each: { prop: 'Size', values: SMLXL, key: 'size-{v}' },
        set: 'Badge : Shape,Size,State',
        where: { Shape: 'Rectangle', State: 'Default' },
        tokens: {
          'padding-y': ['', 'pt'],
          'padding-x': ['', 'pr'],
          gap: ['', 'gap'],
          radius: ['', 'r'],
          'icon-size': ['>arrow-down-01-round', 'h'],
        },
      },
      { key: 'rounded', set: 'Badge : Shape,Size,State', where: { Shape: 'rounded', Size: 'M', State: 'Default' }, tokens: { radius: ['', 'r'] } },
    ],
  },
  {
    component: 'count-badge',
    title: 'Count Badge',
    page: 'Badges',
    description: 'Numeric counter used in tabs and menus.',
    groups: ['S', 'M', 'L', 'XL'].map((s) => ({
      key: `size-${s.toLowerCase()}`,
      set: `Count Badge / ${s}`,
      where: { Shape: 'Standard' },
      tokens: { 'padding-x': ['', 'pr'], radius: ['', 'r'] },
    })),
  },
  {
    component: 'avatar',
    title: 'Avatar',
    page: 'Avatars',
    description: 'User image or initials. Type "Image Rounded" uses radius-rounded instead of a circle.',
    groups: [
      {
        each: { prop: 'Size', values: ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'], key: 'size-{v}' },
        set: 'Avatar',
        where: { Type: 'Image' },
        tokens: { size: ['>Image', 'h'], radius: ['>Image', 'r'] },
      },
      {
        each: { prop: 'Size', values: ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'], key: 'rounded-{v}' },
        set: 'Avatar',
        where: { Type: 'Image Rounded' },
        tokens: { radius: ['>Image', 'r'] },
      },
      { key: 'group-spaced', set: 'Avatar Group', where: { State: 'Spaced' }, tokens: { gap: ['>Avatar Group', 'gap'] } },
      { key: 'group-stacked', set: 'Avatar Group', where: { State: 'Stacked' }, tokens: { overlap: ['>Avatar Group', 'gap'] } },
    ],
  },
  {
    component: 'accordion',
    title: 'Accordion',
    page: 'Accordian',
    description: 'Stacked collapsible sections. First item rounds its top corners, last item its bottom corners.',
    groups: [
      {
        key: 'item',
        set: 'Accordion Item',
        where: { State: 'head' },
        tokens: {
          padding: ['', 'pt'],
          gap: ['', 'gap'],
          radius: ['', 'r0'],
          'title-gap': ['>Accordion Title', 'gap'],
          'icon-size': ['>Accordion Title>circle-arrow-down-left-round', 'h'],
        },
      },
    ],
  },
  {
    component: 'breadcrumb',
    title: 'Breadcrumb',
    page: 'Breadcrumb',
    groups: [
      { key: 'base', set: 'Breadcrumb Template', tokens: { gap: ['', 'gap'] } },
      { key: 'item', set: 'Breadcrumb Base', where: { Type: 'Dropdown' }, tokens: { gap: ['', 'gap'], 'icon-size': ['>Lucide Icons / chevron-down', 'h'] } },
      { key: 'ellipsis', set: 'Breadcrumb Base', where: { Type: 'Ellipsis - Default' }, tokens: { padding: ['', 'pt'], 'icon-size': ['>Lucide Icons / ellipsis', 'h'] } },
      { key: 'menu-item', set: 'Breadcrumb Options', where: { Type: 'Default' }, tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'] } },
    ],
  },
  {
    component: 'calendar',
    title: 'Calendar',
    page: 'Calendar',
    description: 'Month grid. Figma has two copies of Calendar / Date Picker; the 1819:* sets are used.',
    groups: [
      {
        key: 'base',
        set: '1819:6058',
        where: { State: 'Default' },
        tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'border-width': ['', 'sw'], width: ['', 'w'] },
      },
      { key: 'day', set: '1819:6028', where: { Type: 'Today' }, tokens: { size: ['', 'h'], radius: ['', 'r'], 'border-width': ['', 'sw'] } },
      { key: 'range', set: '1819:6058', where: { State: 'Date Range' }, tokens: { gap: ['>Frame 18', 'gap'] } },
    ],
  },
  {
    component: 'card',
    title: 'Card',
    page: 'Card',
    groups: [
      {
        key: 'info',
        set: 'Info Card',
        where: { State: 'Default' },
        tokens: {
          radius: ['', 'r'],
          'border-width': ['', 'sw'],
          'padding-y': ['>Content', 'pt'],
          'padding-x': ['>Content', 'pr'],
          gap: ['>Content', 'gap'],
        },
      },
      {
        key: 'callout',
        set: 'Callout Card',
        where: { Type: 'Image Right', State: 'Default' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'], 'content-gap': ['>Frame>Content', 'gap'] },
      },
      { key: 'tags', set: 'Chip', where: { State: 'Default' }, tokens: { gap: ['', 'gap'] } },
    ],
  },
  {
    component: 'table',
    title: 'Data Table',
    page: 'Data Tables',
    groups: [
      {
        key: 'row',
        set: 'Table Items',
        where: { Type: 'List Item', State: 'Default', Stroked: 'False' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], height: ['', 'h'] },
      },
      { key: 'header', set: 'Table Header', where: { Type: 'Title' }, tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'] } },
    ],
  },
  {
    component: 'collapsible',
    title: 'Collapsible',
    page: 'Collapsible',
    groups: [
      {
        key: 'base',
        set: 'Collapsible',
        where: { Open: 'True' },
        tokens: { gap: ['', 'gap'], 'trigger-padding-x': ['>Trigger', 'pr'], 'trigger-gap': ['>Trigger', 'gap'] },
      },
    ],
  },
  {
    component: 'combobox',
    title: 'Combobox',
    page: 'Combobox',
    groups: [
      {
        key: 'item',
        set: 'Combobox Items',
        where: { State: 'Plain', Type: 'Active' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'] },
      },
      {
        key: 'panel',
        set: 'Combobox Template',
        where: { 'Property 1': 'v2' },
        tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'border-width': ['', 'sw'] },
      },
    ],
  },
  {
    component: 'checkbox',
    title: 'Checkbox',
    page: 'Form Control',
    groups: ['20', '24'].map((s) => ({
      key: `size-${s}`,
      set: 'Form Control - Items',
      where: { Type: 'Checkbox', Size: s, State: 'Default' },
      tokens: { size: ['', 'h'], radius: ['>Outer Rectangle', 'r'], 'border-width': ['>Outer Rectangle', 'sw'] },
    })),
  },
  {
    component: 'switch',
    title: 'Switch',
    page: 'Form Control',
    groups: ['20', '24'].map((s) => ({
      key: `size-${s}`,
      set: 'Form Control - Items',
      where: { Type: 'Switch', Size: s, State: 'Default' },
      tokens: { height: ['', 'h'], width: ['', 'w'], 'thumb-size': ['>Container>Knob', 'h'], 'border-width': ['>Container>Background', 'sw'] },
    })),
  },
  {
    component: 'form-control',
    title: 'Form Control (label row)',
    page: 'Form Control',
    groups: [{ key: 'base', set: 'Form Control - Template', where: { Icon: 'Checkbox' }, tokens: { gap: ['', 'gap'] } }],
  },
  {
    component: 'input',
    title: 'Input Field',
    page: 'Input Fields',
    description: 'Text, dropdown, date, phone, units and link inputs share these sizes (Figma "Free Text Size").',
    groups: [
      {
        each: { prop: 'Size', values: SMLXL, key: 'size-{v}' },
        set: 'Free Text Size',
        tokens: {
          height: ['>Input', 'h'],
          'padding-y': ['>Input', 'pt'],
          'padding-x': ['>Input', 'pr'],
          radius: ['>Input', 'r'],
          'border-width': ['>Input', 'sw'],
          'min-width': ['>Input', 'minW'],
          width: ['', 'w'],
          'label-gap': ['', 'gap'],
          'hint-gap': ['>Frame', 'gap'],
          'hint-icon-size': ['>Frame>Arrow', 'h'],
        },
      },
    ],
  },
  {
    component: 'textarea',
    title: 'Paragraph (textarea)',
    page: 'Input Fields',
    groups: [
      {
        each: { prop: 'Size', values: SMLXL, key: 'size-{v}' },
        set: 'Paragraph Size',
        tokens: { 'min-height': ['>Input', 'h'], 'padding-y': ['>Input', 'pt'], 'padding-x': ['>Input', 'pr'], radius: ['>Input', 'r'] },
      },
    ],
  },
  {
    component: 'searchbar',
    title: 'Searchbar',
    page: 'Input Fields',
    groups: [
      {
        each: { prop: 'Size', values: SMLXL, key: 'size-{v}' },
        set: 'Searchbar Size',
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'], 'icon-size': ['>Frame>Icon', 'h'], 'icon-gap': ['>Frame', 'gap'] },
      },
    ],
  },
  {
    component: 'otp',
    title: 'OTP Input',
    page: 'Input Fields',
    groups: [{ key: 'base', set: 'OTP Size', where: { Size: 'S' }, tokens: { gap: ['>OTP Input Container', 'gap'], 'section-gap': ['', 'gap'] } }],
  },
  {
    component: 'file-upload',
    title: 'File Upload',
    page: 'File Upload',
    groups: [
      {
        key: 'dropzone',
        set: 'File upload / Prompt',
        where: { State: 'Rest' },
        tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'border-width': ['', 'sw'], width: ['', 'w'], 'icon-size': ['>upload-04', 'h'], 'text-gap': ['>Text', 'gap'] },
      },
      {
        key: 'file',
        set: 'File upload / Upload State',
        where: { State: 'Error' },
        tokens: {
          gap: ['>File List>File upload - Completed>Left content', 'gap'],
          'icon-box': ['>File List>File upload - Completed>Left content>Icon', 'h'],
          'icon-box-padding': ['>File List>File upload - Completed>Left content>Icon', 'pt'],
          'icon-box-radius': ['>File List>File upload - Completed>Left content>Icon', 'r'],
          'list-gap': ['>File List', 'gap'],
        },
      },
    ],
  },
  {
    component: 'dialog',
    title: 'Modal / Dialog',
    page: 'Modal / Dialog',
    groups: [
      { key: 'base', set: 'Modal Component', tokens: { radius: ['', 'r'], width: ['>1. Header - Dialog', 'w'] } },
      {
        key: 'header',
        set: 'Modal Component',
        tokens: {
          'padding-top': ['>1. Header - Dialog', 'pt'],
          'padding-right': ['>1. Header - Dialog', 'pr'],
          'padding-bottom': ['>1. Header - Dialog', 'pb'],
          'padding-left': ['>1. Header - Dialog', 'pl'],
          gap: ['>1. Header - Dialog', 'gap'],
        },
      },
      {
        key: 'body',
        set: 'Modal Component',
        tokens: { 'padding-y': ['>Context Container', 'pt'], 'padding-x': ['>Context Container', 'pr'], gap: ['>Context Container', 'gap'] },
      },
      {
        key: 'footer',
        set: 'Modal Component',
        tokens: { 'padding-y': ['>3. Footer - Dialog', 'pt'], 'padding-x': ['>3. Footer - Dialog', 'pr'], gap: ['>3. Footer - Dialog', 'gap'] },
      },
    ],
  },
  {
    component: 'pagination',
    title: 'Pagination',
    page: 'Pagination',
    groups: [
      {
        key: 'section',
        set: 'Pagination',
        where: { Variant: 'Page Numbers' },
        tokens: { 'padding-y': ['>Pagination Info', 'pt'], 'padding-x': ['>Pagination Info', 'pr'], gap: ['>Items Per Page Container', 'gap'] },
      },
      {
        key: 'pages',
        set: 'Pagination',
        where: { Variant: 'Page Numbers' },
        tokens: { gap: ['>Page Navigation>Items', 'gap'], 'number-gap': ['>Page Navigation>Items>Page Numbers', 'gap'] },
      },
      {
        key: 'select',
        set: 'Pagination',
        where: { Variant: 'Page Numbers' },
        tokens: {
          'padding-y': ['>Items Per Page Container>Input', 'pt'],
          'padding-x': ['>Items Per Page Container>Input', 'pr'],
          gap: ['>Items Per Page Container>Input', 'gap'],
          radius: ['>Items Per Page Container>Input', 'r'],
          'border-width': ['>Items Per Page Container>Input', 'sw'],
        },
      },
    ],
  },
  {
    component: 'separator',
    title: 'Separator',
    page: 'Separator',
    groups: [{ key: 'vertical', set: 'Separator', where: { 'Vert. / Horz.': 'False' }, tokens: { length: ['', 'h'] } }],
  },
  {
    component: 'inline-message',
    title: 'Inline Validation Message',
    page: 'System Feedback',
    groups: ['s', 'm', 'l'].map((s) => ({
      key: `size-${s}`,
      set: 'Inline Validation Message',
      where: { Size: s, State: 'error' },
      tokens: { gap: ['', 'gap'], 'icon-box': ['>Frame', 'h'], 'icon-size': ['>Frame>Icon', 'h'], 'text-gap': ['>Frame#2', 'gap'] },
    })),
  },
  {
    component: 'snackbar',
    title: 'Snackbar',
    page: 'System Feedback',
    groups: [
      {
        key: 'base',
        set: 'Snackbar',
        where: { State: 'Error', Style: 'Toned' },
        tokens: {
          'padding-y': ['', 'pt'],
          'padding-x': ['', 'pr'],
          gap: ['', 'gap'],
          radius: ['', 'r'],
          'actions-gap': ['>Frame', 'gap'],
          'button-gap': ['>Frame>Frame', 'gap'],
          'close-icon-size': ['>Frame>Icon', 'h'],
        },
      },
      { key: 'side-stroke', set: 'Snackbar', where: { State: 'Error', Style: 'Toned - Side Stroke' }, tokens: { 'padding-left': ['', 'pl'], 'radius-start': ['', 'r0'] } },
      { key: 'loader', set: 'Snackbar', where: { State: 'Error', Style: 'Toned - Loader' }, tokens: { 'bar-height': ['>Snackbar#2', 'h'] } },
    ],
  },
  {
    component: 'side-nav',
    title: 'Side Navigation',
    page: 'Side Navigation  In Review',
    groups: [
      {
        key: 'base',
        set: 'Template - Side Navigation',
        where: { Version: 'v1' },
        tokens: { width: ['', 'w'], 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], 'group-gap': ['>Top Options', 'gap'] },
      },
      {
        key: 'item',
        set: 'Side Menu',
        where: { Version: 'Curve Block', Type: 'Main Menu', State: 'Default' },
        tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'icon-size': ['>Menu Item>setting-02', 'h'] },
      },
      { key: 'item-sharp', set: 'Side Menu', where: { Version: 'Sharp Block', Type: 'Main Menu', State: 'Default' }, tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'] } },
      {
        key: 'subitem',
        set: 'Submenu (Curve Block)',
        where: { State: 'Default' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'], 'icon-size': ['>Icon', 'h'] },
      },
      { key: 'heading', set: 'Menu Heading', where: { Style: 'Plain' }, tokens: { 'padding-y': ['', 'pt'] } },
      { key: 'separator', set: 'Menu Separator', tokens: { 'padding-y': ['', 'pt'] } },
      { key: 'toggle', set: 'Sidebar Icons', where: { Type: 'Collapse', State: 'Default' }, tokens: { padding: ['', 'pt'], radius: ['', 'r'], 'icon-size': ['>sidebar-left', 'h'] } },
    ],
  },
  {
    component: 'tabs',
    title: 'Tabs',
    page: 'Tabs',
    groups: [
      {
        each: { prop: 'Size', values: SMLXL, key: 'filled-{v}' },
        set: 'Filled Tab: Size, Shape',
        where: { 'Tab.Type': 'Cornered' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'], 'icon-size': ['>Frame>Icon', 'w'] },
      },
      { key: 'filled-rounded', set: 'Filled Tab: Size, Shape', where: { 'Tab.Type': 'Rounded', Size: 'M' }, tokens: { radius: ['', 'r'] } },
      {
        each: { prop: 'Size', values: SMLXL, key: 'stroked-{v}' },
        set: 'Stroked Tab: Size',
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], 'icon-size': ['>Frame>Icon', 'w'] },
      },
      { key: 'list', set: 'Tab Molecule', where: { State: 'Toned Rect' }, tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'border-width': ['', 'sw'] } },
    ],
  },
  {
    component: 'tooltip',
    title: 'Tooltip',
    page: 'Tooltip',
    groups: [
      {
        key: 'base',
        set: 'Tooltip',
        where: { Position: 'Top', Alignment: 'Center' },
        tokens: {
          'padding-y': ['>Tootlip', 'pt'],
          'padding-x': ['>Tootlip', 'pr'],
          gap: ['>Tootlip', 'gap'],
          radius: ['>Tootlip', 'r'],
          'max-width': ['', 'w'],
          'caret-offset': ['>Frame>Tooltip Caret', 'pr'],
          'actions-gap': ['>Tootlip>Frame#2', 'gap'],
        },
      },
    ],
  },
  {
    component: 'top-nav',
    title: 'Top Navigation',
    page: 'Top Navigation  In Review',
    groups: [
      {
        key: 'base',
        set: 'Top Navigation Bar/Default',
        tokens: {
          height: ['>Utility bar', 'h'],
          'padding-y': ['>Utility bar', 'pt'],
          'padding-x': ['>Utility bar', 'pr'],
          gap: ['', 'gap'],
          'items-gap': ['>Utility bar>Nav Bar - Right Items', 'gap'],
          'search-width': ['>Wrapper', 'w'],
        },
      },
      { key: 'notification', set: 'Top Navigation / Notification', where: { State: 'Default' }, tokens: { padding: ['', 'pt'], radius: ['', 'r'], 'icon-size': ['>Notification Icon Default', 'h'] } },
      { key: 'user', set: 'Top Navigation / User Details', where: { State: 'Avatar & Name' }, tokens: { gap: ['', 'gap'], height: ['', 'h'] } },
    ],
  },
  {
    component: 'metric-card',
    title: 'Metric Card',
    page: 'Metrics',
    groups: [
      { key: 'base', set: 'Metric Card', where: { Variation: 'Flat' }, tokens: { padding: ['', 'pt'], gap: ['', 'gap'], radius: ['', 'r'], 'border-width': ['', 'sw'] } },
      { key: 'icon-box', set: 'Metric Card', where: { Variation: 'Icon' }, tokens: { padding: ['>Frame>Frame', 'pt'], radius: ['>Frame>Frame', 'r'], 'icon-size': ['>Frame>Frame>Icon', 'h'] } },
      {
        key: 'indicator',
        set: 'Indicator Type',
        where: { Type: '+ve', HasFill: 'true' },
        tokens: { 'padding-y': ['', 'pt'], 'padding-x': ['', 'pr'], gap: ['', 'gap'], radius: ['', 'r'] },
      },
    ],
  },
  {
    component: 'stepper',
    title: 'Stepper',
    page: 'Stepper',
    groups: [
      { key: 'indicator', set: 'Stepper-State', where: { Model: 'Numbers', State: 'Active', Type: 'Circled' }, tokens: { size: ['>Circle', 'h'], radius: ['>Circle', 'r'] } },
      { key: 'indicator-squared', set: 'Stepper-State', where: { Model: 'Numbers', State: 'Active', Type: 'Squared' }, tokens: { radius: ['>Circle', 'r'] } },
      { key: 'label', set: 'Stepper-Text', where: { State: 'Active', Size: 'Hug' }, tokens: { 'padding-x': ['', 'pr'], gap: ['', 'gap'] } },
      { key: 'step', set: '1101:3453', where: { State: 'Active' }, tokens: { 'padding-x': ['', 'pr'], gap: ['>Row', 'gap'] } },
    ],
  },
];

/**
 * Pixel values of variables from other libraries that Grow - DS layers are bound to.
 * Read from the bound layers in Figma (they are remote variables, not in the Grow export).
 */
export const FOREIGN_VARIABLES = {
  'Space/200': 8,
  'Space/300': 12,
  'Space/400': 16,
  'Font-Size/XXS': 12,
  'Font-Size/M': 16,
  'Font-Size/M3': 20,
  'Radius/200': 8,
  'spacing/0': 0,
  'spacing/1': 4,
  'radius/none': 0,
  'radius/radius': 8,
  'radius/radius-md': 6,
  'border radius/rounded-none': 0,
  'border radius (rounded)/rounded-md': 6,
  'Typography/0': 0,
  '4': 4,
  '8': 8,
};
