import * as datePicker from '@zag-js/date-picker';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateDatePickerProps extends Omit<datePicker.Props, 'dir' | 'getRootNode'> {}

export interface CreateDatePickerReturn extends datePicker.Api {}

export function createDatePicker(
  props: Accessor<CreateDatePickerProps>,
): Accessor<CreateDatePickerReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(datePicker.machine, () => {
    const local = props();
    const ids = field?.().ids;
    const label = ids?.label;
    const control = ids?.control;
    return {
      dir: locale?.().dir,
      locale: locale?.().locale,
      invalid: field?.().invalid,
      readOnly: field?.().readOnly,
      required: field?.().required,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: label ? (index) => (index === 0 ? label : `${label}:${index}`) : undefined,
        input: control ? (index) => (index === 0 ? control : `${control}:${index}`) : undefined,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = datePicker.connect(service, normalizeProps);
    return {
      ...api,
      getInputProps(inputProps) {
        return {
          'aria-describedby': field?.()['aria-describedby'],
          ...api.getInputProps(inputProps),
        };
      },
    };
  };
}
