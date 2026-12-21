import * as select from '@zag-js/select';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateSelectProps extends Omit<select.Props, 'dir' | 'getRootNode'> {}

export interface CreateSelectReturn extends select.Api {}

export function createSelect(props: Accessor<CreateSelectProps>): Accessor<CreateSelectReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(select.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      invalid: field?.().invalid,
      readOnly: field?.().readOnly,
      required: field?.().required,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: field?.().ids.label,
        hiddenSelect: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = select.connect(service, normalizeProps);

    return {
      ...api,
      getTriggerProps: () => ({
        ...api.getTriggerProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
      getHiddenSelectProps() {
        return {
          'aria-describedby': field?.()['aria-describedby'],
          ...api.getHiddenSelectProps(),
        };
      },
    };
  };
}
