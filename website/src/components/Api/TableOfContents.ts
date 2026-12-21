import {getApiDoc, getDataAttrDoc} from '@zag-js/docs';
import {omit} from 'es-toolkit';
import {tableOfContentsAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const attrs = getDataAttrDoc('toc');
const root = getApiDoc('toc').context;
const asChild = {type: 'Snippet', description: 'Render a different element.'};
export default apiEntryFromAnatomy(tableOfContentsAnatomy)({
  Indicator: {context: {asChild}},
  Item: {
    dataAttr: attrs.Item,
    context: {
      item: {type: 'TocItem', description: 'Heading value and depth from the items array.'},
      asChild,
    },
  },
  Link: {dataAttr: attrs.Link, context: {asChild}},
  List: {context: {asChild}},
  Nav: {context: {asChild}},
  Root: {
    context: {
      ...omit(root, ['dir', 'getRootNode']),
      multiple: {type: 'boolean', description: 'Track multiple active headings.'},
      asChild,
    },
  },
  Title: {context: {asChild}},
});
