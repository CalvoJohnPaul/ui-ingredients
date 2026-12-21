import * as combobox from '@zag-js/combobox';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateComboboxProps extends Omit<combobox.Props, 'dir' | 'getRootNode'> {}

export interface CreateComboboxReturn extends combobox.Api {}

export function createCombobox(
  props: Accessor<CreateComboboxProps>,
): Accessor<CreateComboboxReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(combobox.machine, () => {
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
    const api = combobox.connect(service, normalizeProps);
    return {
      ...api,
      getInputProps: () => ({
        ...api.getInputProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
