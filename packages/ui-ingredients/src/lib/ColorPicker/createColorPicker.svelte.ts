import * as colorPicker from '@zag-js/color-picker';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import type {HTMLAttributes} from 'svelte/elements';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';
import {parts} from './ColorPicker.anatomy.js';

interface ElementIds extends colorPicker.ElementIds {
  view?: string;
}

export interface CreateColorPickerProps
  extends Omit<colorPicker.Props, 'ids' | 'dir' | 'getRootNode'> {
  ids?: ElementIds;
}

export interface CreateColorPickerReturn extends colorPicker.Api {
  getViewProps(props: {format: colorPicker.ColorFormat}): HTMLAttributes<HTMLElement>;
  getFormats(): {label: string; value: colorPicker.ColorFormat}[];
}

export function createColorPicker(
  props: Accessor<CreateColorPickerProps>,
): Accessor<CreateColorPickerReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(colorPicker.machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      getRootNode: environment?.().getRootNode,
      readOnly: field?.().readOnly,
      invalid: field?.().invalid,
      required: field?.().required,
      ...local,
      ids: {
        label: field?.().ids.label,
        hiddenInput: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = colorPicker.connect(service, normalizeProps);

    return {
      ...api,
      getTriggerProps: () => ({
        ...api.getTriggerProps(),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
      getViewProps(viewProps) {
        return {
          id: `colorPicker:${props().id}:view`,
          hidden: viewProps.format !== api.format,
          'data-format': api.format,
          ...parts.view.attrs,
        };
      },
      getFormats() {
        return [
          {
            label: 'RGBA',
            value: 'rgba',
          },
          {
            label: 'HSLA',
            value: 'hsla',
          },
          {
            label: 'HSBA',
            value: 'hsba',
          },
        ];
      },
    };
  };
}
