import * as navigationMenu from '@zag-js/navigation-menu';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateNavigationMenuProps
  extends Omit<navigationMenu.Props, 'dir' | 'getRootNode'> {}
export interface CreateNavigationMenuReturn extends navigationMenu.Api {}

export function createNavigationMenu(
  props: Accessor<CreateNavigationMenuProps>,
): Accessor<CreateNavigationMenuReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();
  const service = useMachine(navigationMenu.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));
  return () => navigationMenu.connect(service, normalizeProps);
}
