import * as scrollArea from '@zag-js/scroll-area';
import {normalizeProps, type PropTypes, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateScrollAreaProps extends Omit<scrollArea.Props, 'dir' | 'getRootNode'> {}
export interface CreateScrollAreaReturn extends scrollArea.Api<PropTypes> {}

export function createScrollArea(
  props: Accessor<CreateScrollAreaProps>,
): Accessor<CreateScrollAreaReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(scrollArea.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));

  return () => {
    const api = scrollArea.connect(service, normalizeProps);
    return {
      ...api,
      getViewportProps: () => ({
        ...api.getViewportProps(),
        tabindex: api.hasOverflowX || api.hasOverflowY ? 0 : undefined,
      }),
    };
  };
}
