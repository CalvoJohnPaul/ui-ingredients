import * as numberInput from '@zag-js/number-input';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateNumberInputProps extends Omit<numberInput.Props, 'dir' | 'getRootNode'> {}

export interface CreateNumberInputReturn extends numberInput.Api {}

export function createNumberInput(
  props: Accessor<CreateNumberInputProps>,
): Accessor<CreateNumberInputReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(numberInput.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      locale: locale?.().locale,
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
    const api = numberInput.connect(service, normalizeProps);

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
