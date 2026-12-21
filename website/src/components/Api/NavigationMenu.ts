import {getApiDoc, getDataAttrDoc} from '@zag-js/docs';
import {omit} from 'es-toolkit';
import {navigationMenuAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const attrs = getDataAttrDoc('navigation-menu');
const asChild = {type: 'Snippet', description: 'Render a different element.'};
const value = {type: 'string', description: 'The matching item value. Inherited inside an item.'};
const align = {type: '"start" | "center" | "end"', defaultValue: 'center'};

export default apiEntryFromAnatomy(navigationMenuAnatomy)({
  Root: {
    dataAttr: attrs.Root,
    context: {...omit(getApiDoc('navigation-menu').context, ['dir', 'getRootNode']), asChild},
  },
  List: {dataAttr: attrs.List, context: {asChild}},
  Item: {
    dataAttr: attrs.Item,
    context: {
      value: {type: 'string', description: 'Unique identifier for this item.'},
      disabled: {type: 'boolean', description: 'Disable the item trigger.'},
      asChild,
    },
  },
  Trigger: {dataAttr: attrs.Trigger, context: {asChild}},
  Content: {
    dataAttr: attrs.Content,
    context: {
      value,
      lazyMount: {type: 'boolean', description: 'Mount the panel when first opened.'},
      keepMounted: {type: 'boolean', description: 'Keep the panel mounted after closing.'},
      animateOnMount: {type: 'boolean', description: 'Animate the initial mount.'},
      onExitComplete: {type: '() => void', description: 'Called after the exit animation.'},
      asChild,
    },
  },
  Link: {
    dataAttr: attrs.Link,
    context: {
      value,
      current: {type: 'boolean', description: 'Mark this link as the current page.'},
      closeOnClick: {type: 'boolean', defaultValue: 'true'},
      onSelect: {
        type: '(event: CustomEvent) => void',
        description: 'Prevent default on this event to keep the panel open.',
      },
      asChild,
    },
  },
  Arrow: {dataAttr: attrs.Arrow, context: {asChild}},
  Indicator: {dataAttr: attrs.Indicator, context: {asChild}},
  ItemIndicator: {dataAttr: attrs.ItemIndicator, context: {asChild}},
  Viewport: {dataAttr: attrs.Viewport, context: {align, asChild}},
  ViewportPositioner: {dataAttr: attrs.ViewportPositioner, context: {align, asChild}},
});
