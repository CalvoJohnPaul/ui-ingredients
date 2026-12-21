import {getApiDoc, getDataAttrDoc} from '@zag-js/docs';
import {omit} from 'es-toolkit';
import {dateInputAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const attrs = getDataAttrDoc('date-input');
const root = getApiDoc('date-input').context;
const asChild = {type: 'Snippet', description: 'Render a different element.'};
export default apiEntryFromAnatomy(dateInputAnatomy)({
  Control: {dataAttr: attrs.Control, context: {asChild}},
  HiddenInput: {
    context: {
      index: {
        type: 'number',
        description: 'Date index: 0 for the start or 1 for the end of a range.',
      },
      asChild,
    },
  },
  Label: {
    dataAttr: attrs.Label,
    context: {
      index: {
        type: 'number',
        description: 'Date index: 0 for the start or 1 for the end of a range.',
      },
      asChild,
    },
  },
  Root: {dataAttr: attrs.Root, context: {...omit(root, ['dir', 'getRootNode']), asChild}},
  Segment: {
    dataAttr: attrs.Segment,
    context: {
      index: {
        type: 'number',
        description: 'Date index: 0 for the start or 1 for the end of a range.',
      },
      segment: {type: 'DateSegment', description: 'A segment returned by api().getSegments().'},
      asChild,
    },
  },
  SegmentGroup: {
    dataAttr: attrs.SegmentGroup,
    context: {
      index: {
        type: 'number',
        description: 'Date index: 0 for the start or 1 for the end of a range.',
      },
      asChild,
    },
  },
});
