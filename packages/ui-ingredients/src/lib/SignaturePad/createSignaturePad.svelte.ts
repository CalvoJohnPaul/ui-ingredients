import * as signaturePad from '@zag-js/signature-pad';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateSignaturePadProps extends Omit<signaturePad.Props, 'dir' | 'getRootNode'> {}

export interface CreateSignaturePadReturn extends signaturePad.Api {}

export function createSignaturePad(
  props: Accessor<CreateSignaturePadProps>,
): Accessor<CreateSignaturePadReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(signaturePad.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      readOnly: field?.().readOnly,
      invalid: field?.().invalid,
      required: field?.().required,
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
    const api = signaturePad.connect(service, normalizeProps);
    return {
      ...api,
      getControlProps: () => ({
        ...api.getControlProps(),
        'aria-labelledby': props().ids?.label ?? field?.().ids.label,
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
