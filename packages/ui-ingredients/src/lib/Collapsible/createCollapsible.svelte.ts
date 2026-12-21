import * as collapsible from '@zag-js/collapsible';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateCollapsibleProps extends Omit<collapsible.Props, 'dir' | 'getRootNode'> {}

export interface CreateCollapsibleReturn extends collapsible.Api {}

export function createCollapsible(
  props: Accessor<CreateCollapsibleProps>,
): Accessor<CreateCollapsibleReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(collapsible.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => collapsible.connect(service, normalizeProps);
}
