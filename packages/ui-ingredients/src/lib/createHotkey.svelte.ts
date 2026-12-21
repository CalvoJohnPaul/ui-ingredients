import {isDocument, isElement, isShadowRoot} from '@zag-js/dom-query';
import {type CommandDefinition, createHotkeyStore, type HotkeyOptions} from '@zag-js/hotkeys';
import {isFunction} from 'es-toolkit';
import {getEnvironmentContext} from './EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import type {Accessor} from './types.js';

export interface CreateHotkeyOptions
  extends Pick<CommandDefinition, 'hotkey' | 'action' | 'enabled'>,
    HotkeyOptions {}

/**
 * Register a shortcut during component initialization. The listener is removed
 * when the component unmounts. Pass an accessor for reactive options.
 *
 * @example
 * ```svelte
 * <script lang="ts">
 *   import {createHotkey} from 'ui-ingredients';
 *
 *   let search = $state<HTMLInputElement>();
 *
 *   createHotkey({hotkey: 'Mod+K', action: () => search?.focus()});
 * </script>
 *
 * <input bind:this={search} aria-label="Search" />
 * ```
 */
export function createHotkey(options: CreateHotkeyOptions | Accessor<CreateHotkeyOptions>): void {
  const environment = getEnvironmentContext();

  $effect(() => {
    const {hotkey, action, enabled, target, ...settings} = isFunction(options)
      ? options()
      : options;

    if (enabled === false) return;

    const root = isFunction(target)
      ? target()
      : (target ?? environment?.().getRootNode() ?? document);

    if (!root) return;

    const store = createHotkeyStore({
      target:
        isDocument(root) || isShadowRoot(root) || isElement(root)
          ? root
          : (root.ownerDocument ?? document),
    });

    store.register({
      id: hotkey,
      hotkey,
      action,
      enabled,
      options: settings,
    });

    return () => store.destroy();
  });
}
