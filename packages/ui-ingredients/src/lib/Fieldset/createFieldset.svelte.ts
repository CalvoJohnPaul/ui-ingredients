import {ariaAttr, dataAttr, getWindow} from '@zag-js/dom-query';
import {createAttachmentKey} from 'svelte/attachments';
import type {HTMLAttributes, HTMLFieldsetAttributes} from 'svelte/elements';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';
import {parts} from './Fieldset.anatomy.js';
import {getFieldsetContext, setLegendDisabledContext} from './FieldsetContext.svelte.js';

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
  let firstLegend = $state<Element | null>(null);
  const attachment = createAttachmentKey();

  setLegendDisabledContext((legend) =>
    legend && legend === firstLegend ? (parent?.().disabled ?? false) : disabled,
  );

  function observeRoot(root: Element) {
    const win = getWindow(root);
    function update() {
      hasLegend = !!root.querySelector(`#${CSS.escape(ids.legend)}`);
      hasHelper = !!root.querySelector(`#${CSS.escape(ids.helperText)}`);
      hasError = !!root.querySelector(`#${CSS.escape(ids.errorText)}`);
      firstLegend = root.matches('fieldset') ? root.querySelector(':scope > legend') : null;
    }

    update();
    const observer = new win.MutationObserver(update);
    observer.observe(root, {childList: true, subtree: true, attributeFilter: ['id']});
    return () => observer.disconnect();
  }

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
      [attachment]: observeRoot,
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
