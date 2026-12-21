import {fieldsetAnatomy} from 'ui-ingredients';
import {apiEntryFromAnatomy} from './utils';

const asChild = {type: 'Snippet', description: 'Render a different element.'};
const state = {
  'data-disabled': 'Present when the fieldset is disabled.',
  'data-invalid': 'Present when the fieldset is invalid.',
};

export default apiEntryFromAnatomy(fieldsetAnatomy)({
  Root: {
    context: {
      asChild,
      id: {type: 'string', description: 'Base identifier for the generated part IDs.'},
      ids: {
        type: '{ root?: string; legend?: string; helperText?: string; errorText?: string }',
        description: 'Override individual part IDs.',
      },
      disabled: {type: 'boolean', description: 'Disable the form controls in the group.'},
      invalid: {type: 'boolean', description: 'Mark the group as invalid and show its error.'},
    },
    dataAttr: {'data-scope': 'fieldset', 'data-part': 'root', ...state},
  },
  Legend: {
    context: {asChild},
    dataAttr: {'data-scope': 'fieldset', 'data-part': 'legend', ...state},
  },
  HelperText: {
    context: {asChild},
    dataAttr: {'data-scope': 'fieldset', 'data-part': 'helper-text'},
  },
  ErrorText: {
    context: {asChild},
    dataAttr: {'data-scope': 'fieldset', 'data-part': 'error-text', 'data-state': 'open | closed'},
  },
});
