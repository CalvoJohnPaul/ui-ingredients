import * as editable from '@zag-js/editable';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateEditableProps extends Omit<editable.Props, 'dir' | 'getRootNode'> {}

export interface CreateEditableReturn extends editable.Api {}

export function createEditable(
  props: Accessor<CreateEditableProps>,
): Accessor<CreateEditableReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(editable.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      invalid: field?.().invalid,
      readOnly: field?.().readOnly,
      required: field?.().required,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: field?.().ids.label,
        input: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = editable.connect(service, normalizeProps);

    return {
      ...api,
      getInputProps() {
        return {
          'aria-describedby': field?.()['aria-describedby'],
          ...api.getInputProps(),
        };
      },
    };
  };
}
