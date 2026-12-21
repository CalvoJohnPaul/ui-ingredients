import {getApiDoc, getDataAttrDoc} from '@zag-js/docs';
import {omit} from 'es-toolkit';
import {cascadeSelectAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const attrs = getDataAttrDoc('cascade-select');
const root = getApiDoc('cascade-select').context;
const asChild = {type: 'Snippet', description: 'Render a different element.'};
export default apiEntryFromAnatomy(cascadeSelectAnatomy)({
  ClearTrigger: {dataAttr: attrs.ClearTrigger, context: {asChild}},
  Content: {dataAttr: attrs.Content, context: {asChild}},
  Control: {dataAttr: attrs.Control, context: {asChild}},
  HiddenInput: {context: {asChild}},
  Indicator: {dataAttr: attrs.Indicator, context: {asChild}},
  Item: {
    dataAttr: attrs.Item,
    context: {
      indexPath: {
        type: 'number[]',
        description: 'Zero-based path from the root of the collection.',
      },
      asChild,
    },
  },
  ItemIndicator: {dataAttr: attrs.ItemIndicator, context: {asChild}},
  ItemText: {dataAttr: attrs.ItemText, context: {asChild}},
  Label: {dataAttr: attrs.Label, context: {asChild}},
  List: {
    dataAttr: attrs.List,
    context: {
      indexPath: {
        type: 'number[]',
        description: 'Zero-based path from the root of the collection.',
      },
      asChild,
    },
  },
  Positioner: {context: {asChild}},
  Root: {
    dataAttr: attrs.Root,
    context: {
      ...omit(root, ['dir', 'getRootNode']),
      lazyMount: {type: 'boolean', description: 'Mount the popup when first opened.'},
      keepMounted: {type: 'boolean', description: 'Keep the popup mounted after closing.'},
      animateOnMount: {type: 'boolean', description: 'Animate the initial mount.'},
      onExitComplete: {
        type: '() => void',
        description: 'Called after the exit animation finishes.',
      },
      asChild,
    },
  },
  Trigger: {dataAttr: attrs.Trigger, context: {asChild}},
  ValueText: {
    dataAttr: attrs.ValueText,
    context: {
      placeholder: {type: 'string', description: 'Text shown before a choice is made.'},
      asChild,
    },
  },
});
