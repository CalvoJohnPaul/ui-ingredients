import * as dateInput from '@zag-js/date-input';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateDateInputProps extends Omit<dateInput.Props, 'dir' | 'getRootNode'> {}

export interface CreateDateInputReturn extends dateInput.Api {}

export function createDateInput(
  props: Accessor<CreateDateInputProps>,
): Accessor<CreateDateInputReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(dateInput.machine, () => {
    const local = props();
    const ids = field?.().ids;
    const label = ids?.label;
    const control = ids?.control;
    return {
      dir: locale?.().dir,
      locale: locale?.().locale,
      invalid: field?.().invalid || undefined,
      readOnly: field?.().readOnly,
      required: field?.().required,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: label ? (index) => (index === 0 ? label : `${label}:${index}`) : undefined,
        hiddenInput: control
          ? (index) => (index === 0 ? control : `${control}:${index}`)
          : undefined,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = dateInput.connect(service, normalizeProps);
    return {
      ...api,
      getLabelProps(labelProps) {
        const attrs = api.getLabelProps(labelProps);
        // Zag focuses the first segment of the whole range for both labels.
        return {
          ...attrs,
          onclick() {
            if (api.disabled) return;
            const {id} = api.getSegmentGroupProps(labelProps);
            if (!id) return;
            service.scope.getById(id)?.querySelector<HTMLElement>('[role="spinbutton"]')?.focus();
          },
        };
      },
      getSegmentGroupProps(groupProps) {
        return {
          'aria-describedby': field?.()['aria-describedby'],
          ...api.getSegmentGroupProps(groupProps),
        };
      },
    };
  };
}
