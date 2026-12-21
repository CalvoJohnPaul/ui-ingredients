import {normalizeProps, useMachine} from '@zag-js/svelte';
import * as tagsInput from '@zag-js/tags-input';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';
export interface CreateTagsInputProps extends Omit<tagsInput.Props, 'dir' | 'getRootNode'> {}

export interface CreateTagsInputReturn extends tagsInput.Api {}

export function createTagsInput(
  props: Accessor<CreateTagsInputProps>,
): Accessor<CreateTagsInputReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(tagsInput.machine, () => {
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
        input: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = tagsInput.connect(service, normalizeProps);
    return {
      ...api,
      getInputProps: () => ({
        ...api.getInputProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
    };
  };
}
