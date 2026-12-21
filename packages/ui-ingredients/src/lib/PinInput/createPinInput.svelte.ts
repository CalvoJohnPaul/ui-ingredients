import * as pinInput from '@zag-js/pin-input';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreatePinInputProps extends Omit<pinInput.Props, 'dir' | 'getRootNode'> {}

export interface CreatePinInputReturn extends pinInput.Api {}

export function createPinInputContext(
  props: Accessor<CreatePinInputProps>,
): Accessor<CreatePinInputReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(pinInput.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      invalid: field?.().invalid,
      required: field?.().required,
      readOnly: field?.().readOnly,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: field?.().ids.label,
        hiddenInput: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = pinInput.connect(service, normalizeProps);
    return {
      ...api,
      getControlProps: () => ({
        ...api.getControlProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
