import * as clipboard from '@zag-js/clipboard';
import {dataAttr} from '@zag-js/dom-query';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateClipboardProps extends Omit<clipboard.Props, 'getRootNode'> {
  disabled?: boolean;
}

export interface CreateClipboardReturn extends clipboard.Api {
  disabled: boolean;
}

export function createClipboard(
  props: Accessor<CreateClipboardProps>,
): Accessor<CreateClipboardReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const environment = getEnvironmentContext();
  const {disabled: localDisabled, ...machineProps} = $derived(props());
  const disabled = $derived(
    fieldset?.().disabled || (localDisabled ?? field?.().disabled ?? false),
  );

  const service = useMachine(clipboard.machine, () => ({
    getRootNode: environment?.().getRootNode,
    ...machineProps,
    ids: {
      label: field?.().ids.label,
      input: field?.().ids.control,
      ...machineProps.ids,
    },
  }));

  return () => {
    const api = clipboard.connect(service, normalizeProps);
    const state = {'data-disabled': dataAttr(disabled)};
    return {
      ...api,
      disabled,
      copy() {
        if (!disabled) api.copy();
      },
      getRootProps: () => ({...api.getRootProps(), ...state}),
      getLabelProps: () => ({...api.getLabelProps(), ...state}),
      getControlProps: () => ({...api.getControlProps(), ...state}),
      getInputProps: () => ({
        ...api.getInputProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
        ...state,
        disabled,
        ...(disabled && {oncopy: undefined, onfocus: undefined}),
      }),
      getTriggerProps: () => ({
        ...api.getTriggerProps(),
        ...state,
        disabled,
        ...(disabled && {onclick: undefined, 'aria-disabled': true}),
      }),
    };
  };
}
