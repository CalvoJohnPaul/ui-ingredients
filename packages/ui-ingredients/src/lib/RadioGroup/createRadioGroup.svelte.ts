import * as radioGroup from '@zag-js/radio-group';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateRadioGroupProps extends Omit<radioGroup.Props, 'dir' | 'getRootNode'> {}

export interface CreateRadioGroupReturn extends radioGroup.Api {}

export function createRadioGroup(
  props: Accessor<CreateRadioGroupProps>,
): Accessor<CreateRadioGroupReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(radioGroup.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => radioGroup.connect(service, normalizeProps);
}
