import {ariaAttr, dataAttr, getDocument, getWindow} from '@zag-js/dom-query';
import type {HTMLAttributes, HTMLFieldsetAttributes} from 'svelte/elements';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';
import {parts} from './Fieldset.anatomy.js';
import {getFieldsetContext} from './FieldsetContext.svelte.js';

interface ElementIds {
  root: string;
  legend: string;
  helperText: string;
  errorText: string;
}

export interface CreateFieldsetProps {
  id: string;
  ids?: Partial<ElementIds>;
  disabled?: boolean;
  invalid?: boolean;
}

export interface CreateFieldsetReturn {
  ids: ElementIds;
  disabled: boolean;
  invalid: boolean;
  getRootProps(): HTMLFieldsetAttributes;
  getLegendProps(): HTMLAttributes<HTMLLegendElement>;
  getHelperTextProps(): HTMLAttributes<HTMLSpanElement>;
  getErrorTextProps(): HTMLAttributes<HTMLSpanElement>;
}

export function createFieldset(
  props: Accessor<CreateFieldsetProps>,
): Accessor<CreateFieldsetReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();
  const parent = getFieldsetContext();
  const disabled = $derived(parent?.().disabled || props().disabled || false);
  const invalid = $derived(props().invalid ?? false);
  const id = $derived(props().id);
  const ids = $derived({
    root: props().ids?.root ?? `fieldset:${id}`,
    legend: props().ids?.legend ?? `fieldset:${id}:legend`,
    helperText: props().ids?.helperText ?? `fieldset:${id}:helper-text`,
    errorText: props().ids?.errorText ?? `fieldset:${id}:error-text`,
  });

  let hasLegend = $state(false);
  let hasHelper = $state(false);
  let hasError = $state(false);

  $effect(() => {
    const scope = environment?.().getRootNode() ?? document;
    const win = getWindow(scope);
    const container =
      scope instanceof win.Element || scope instanceof win.DocumentFragment
        ? scope
        : getDocument(scope);
    const root = container.querySelector(`#${CSS.escape(ids.root)}`);
    if (!root) return;

    function update() {
      hasLegend = !!root?.querySelector(`#${CSS.escape(ids.legend)}`);
      hasHelper = !!root?.querySelector(`#${CSS.escape(ids.helperText)}`);
      hasError = !!root?.querySelector(`#${CSS.escape(ids.errorText)}`);
    }

    update();
    const observer = new win.MutationObserver(update);
    observer.observe(root, {childList: true, subtree: true});
    return () => observer.disconnect();
  });

  const state = $derived({
    dir: locale?.().dir,
    'data-disabled': dataAttr(disabled),
    'data-invalid': dataAttr(invalid),
  });

  return () => ({
    ids,
    disabled,
    invalid,
    getRootProps: () => ({
      ...parts.root.attrs,
      ...state,
      id: ids.root,
      disabled,
      'aria-invalid': ariaAttr(invalid),
      'aria-labelledby': hasLegend ? ids.legend : undefined,
      'aria-describedby':
        [invalid && hasError && ids.errorText, hasHelper && ids.helperText]
          .filter(Boolean)
          .join(' ') || undefined,
    }),
    getLegendProps: () => ({...parts.legend.attrs, ...state, id: ids.legend}),
    getHelperTextProps: () => ({...parts.helperText.attrs, id: ids.helperText}),
    getErrorTextProps: () => ({...parts.errorText.attrs, id: ids.errorText, 'aria-live': 'polite'}),
  });
}
