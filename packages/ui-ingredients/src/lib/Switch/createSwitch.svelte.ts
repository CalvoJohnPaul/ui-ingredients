import {normalizeProps, useMachine} from '@zag-js/svelte';
import * as switch_ from '@zag-js/switch';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateSwitchProps extends Omit<switch_.Props, 'dir' | 'getRootNode'> {}

export interface CreateSwitchReturn extends switch_.Api {}

export function createSwitch(props: Accessor<CreateSwitchProps>): Accessor<CreateSwitchReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(switch_.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      readOnly: field?.().readOnly,
      invalid: field?.().invalid,
      required: field?.().required,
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
    const api = switch_.connect(service, normalizeProps);
    return {
      ...api,
      getHiddenInputProps: () => ({
        ...api.getHiddenInputProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
