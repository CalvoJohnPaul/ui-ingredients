import * as slider from '@zag-js/slider';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateSliderProps extends Omit<slider.Props, 'dir' | 'getRootNode'> {}

export interface CreateSliderReturn extends slider.Api {}

export function createSlider(props: Accessor<CreateSliderProps>): Accessor<CreateSliderReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const local = $derived(props());
  const disabled = $derived(fieldset?.().disabled || (local.disabled ?? field?.().disabled));
  const service = useMachine(slider.machine, () => {
    const control = field?.().ids.control;
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      readOnly: field?.().readOnly,
      invalid: field?.().invalid,
      ...local,
      ids: {
        label: field?.().ids.label,
        hiddenInput: control
          ? (index) => (index === 0 ? control : `${control}:${index}`)
          : undefined,
        ...local.ids,
      },
      disabled,
    };
  });

  return () => {
    const api = slider.connect(service, normalizeProps);
    return {
      ...api,
      getHiddenInputProps: (thumbProps) => ({
        ...api.getHiddenInputProps(thumbProps),
        disabled,
      }),
      getThumbProps: (thumbProps) => ({
        ...api.getThumbProps(thumbProps),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
