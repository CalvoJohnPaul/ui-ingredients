import * as accordion from '@zag-js/accordion';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateAccordionProps extends Omit<accordion.Props, 'dir' | 'getRootNode'> {}

export interface CreateAccordionReturn extends accordion.Api {}

export function createAccordion(
  props: Accessor<CreateAccordionProps>,
): Accessor<CreateAccordionReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();
  const service = useMachine(accordion.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => accordion.connect(service, normalizeProps);
}
