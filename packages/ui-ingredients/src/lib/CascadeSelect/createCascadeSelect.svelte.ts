import * as cascadeSelect from '@zag-js/cascade-select';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getFieldContext} from '../Field/FieldContext.svelte.js';
import {getFieldsetContext} from '../Fieldset/FieldsetContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateCascadeSelectProps
  extends Omit<cascadeSelect.Props, 'dir' | 'getRootNode'> {}

export interface CreateCascadeSelectReturn extends cascadeSelect.Api {}

// Zag populates selectedItems on interaction only. Derive it from the value
// so presets and controlled changes use the same formatter as user selections.
const machine: typeof cascadeSelect.machine = {
  ...cascadeSelect.machine,
  context(params) {
    const context = cascadeSelect.machine.context?.(params);
    if (!context) throw new Error('CascadeSelect requires a machine context');
    const {bindable, prop} = params;
    return {
      ...context,
      selectedItems: bindable(() => ({
        defaultValue: [],
        value: context.value.get().map((path) => {
          const collection = prop('collection');
          const indices = collection.getIndexPath(path);
          return indices.map((_, i) => collection.at(indices.slice(0, i + 1)));
        }),
      })),
    };
  },
};

export function createCascadeSelect(
  props: Accessor<CreateCascadeSelectProps>,
): Accessor<CreateCascadeSelectReturn> {
  const field = getFieldContext();
  const fieldset = getFieldsetContext();
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(machine, () => {
    const local = props();
    return {
      dir: locale?.().dir,
      invalid: field?.().invalid,
      readOnly: field?.().readOnly,
      required: field?.().required,
      getRootNode: environment?.().getRootNode,
      ...local,
      // Presence mounts the positioner after the open event.
      positioning: {
        placement: 'bottom-start' as const,
        gutter: 8,
        ...local.positioning,
        defer: true,
      },
      ids: {
        label: field?.().ids.label,
        trigger: field?.().ids.control,
        ...local.ids,
      },
      disabled: fieldset?.().disabled || (local.disabled ?? field?.().disabled),
    };
  });

  return () => {
    const api = cascadeSelect.connect(service, normalizeProps);

    return {
      ...api,
      // Zag renders treeitems in separate columns. Only the expanded branch owns a child column.
      getTriggerProps: () => ({
        ...api.getTriggerProps(),
        'aria-haspopup': 'tree',
        'aria-invalid': service.prop('invalid'),
        'aria-required': service.prop('required'),
        'aria-readonly': service.prop('readOnly'),
        'aria-describedby': field?.()['aria-describedby'] || undefined,
      }),
      getContentProps() {
        const attrs = api.getContentProps();
        return {
          ...attrs,
          role: 'tree',
          'aria-activedescendant': api.highlightedValue.length
            ? attrs['aria-activedescendant']
            : undefined,
        };
      },
      getListProps(item) {
        return {
          ...api.getListProps(item),
          'aria-level': undefined,
          role: item.indexPath.length ? 'group' : 'presentation',
        };
      },
      getItemProps(item) {
        const state = api.getItemState(item);
        const attrs = api.getItemProps(item);
        return {
          ...attrs,
          'aria-level': state.depth,
          'aria-selected': state.selected,
          'aria-haspopup': undefined,
          'aria-expanded': state.hasChildren ? state.highlighted : undefined,
          'aria-controls': undefined,
          'aria-owns': state.highlighted ? attrs['aria-owns'] : undefined,
        };
      },
    };
  };
}
