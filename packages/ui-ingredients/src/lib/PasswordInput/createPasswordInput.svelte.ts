import * as passwordInput from '@zag-js/password-input';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreatePasswordInputProps
  extends Omit<passwordInput.Props, 'dir' | 'getRootNode'> {}

export interface CreatePasswordInputReturn extends passwordInput.Api {}

export function createPasswordInputContext(
  props: Accessor<CreatePasswordInputProps>,
): Accessor<CreatePasswordInputReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(passwordInput.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      ids: {
        label: field?.().ids.label,
        input: field?.().ids.control,
      },
      invalid: field?.().invalid,
      required: field?.().required,
      readOnly: field?.().readOnly,
      getRootNode: environment?.().getRootNode,
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => passwordInput.connect(service, normalizeProps);
}
