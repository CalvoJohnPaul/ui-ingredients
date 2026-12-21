import * as listbox from '@zag-js/listbox';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateListboxProps extends Omit<listbox.Props, 'dir' | 'getRootNode'> {}

export interface CreateListboxReturn extends listbox.Api {}

export function createListbox(props: Accessor<CreateListboxProps>): Accessor<CreateListboxReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(listbox.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      ...local,
      ids: {
        label: field?.().ids.label,
        content: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = listbox.connect(service, normalizeProps);
    return {
      ...api,
      getContentProps: () => ({
        ...api.getContentProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
