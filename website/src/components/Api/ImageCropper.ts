import {getApiDoc, getDataAttrDoc} from '@zag-js/docs';
import {omit} from 'es-toolkit';
import {imageCropperAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const attrs = getDataAttrDoc('image-cropper');
const root = getApiDoc('image-cropper').context;
const asChild = {type: 'Snippet', description: 'Render a different element.'};
export default apiEntryFromAnatomy(imageCropperAnatomy)({
  Grid: {
    dataAttr: attrs.Grid,
    context: {
      axis: {type: "'horizontal' | 'vertical'", description: 'Direction of the grid lines.'},
      asChild,
    },
  },
  Handle: {
    dataAttr: attrs.Handle,
    context: {
      position: {type: 'HandlePosition', description: 'Edge or corner to resize.'},
      asChild,
    },
  },
  Image: {dataAttr: attrs.Image, context: {asChild}},
  Root: {dataAttr: attrs.Root, context: {...omit(root, ['dir', 'getRootNode']), asChild}},
  Selection: {dataAttr: attrs.Selection, context: {asChild}},
  Viewport: {dataAttr: attrs.Viewport, context: {asChild}},
});
