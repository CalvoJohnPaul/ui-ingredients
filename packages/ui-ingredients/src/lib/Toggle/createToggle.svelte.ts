import {normalizeProps, useMachine} from '@zag-js/svelte';
import * as toggle from '@zag-js/toggle';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateToggleProps extends toggle.Props {}
export interface CreateToggleReturn extends toggle.Api {}

export function createToggle(props: Accessor<CreateToggleProps>): Accessor<CreateToggleReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();

  const service = useMachine(toggle.machine, () => {
    const local = props();
    return {
      ...local,
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });
  return () => toggle.connect(service, normalizeProps);
}
