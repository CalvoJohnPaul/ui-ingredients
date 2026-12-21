import * as angleSlider from '@zag-js/angle-slider';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateAngleSliderProps extends Omit<angleSlider.Props, 'dir' | 'getRootNode'> {}

export interface CreateAngleSliderReturn extends angleSlider.Api {}

export function createAngleSlider(
  props: Accessor<CreateAngleSliderProps>,
): Accessor<CreateAngleSliderReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(angleSlider.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => angleSlider.connect(service, normalizeProps);
}
