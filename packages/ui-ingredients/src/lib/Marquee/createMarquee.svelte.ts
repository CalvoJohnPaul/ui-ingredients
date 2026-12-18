import * as marquee from '@zag-js/marquee';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateMarqueeProps extends Omit<marquee.Props, 'dir' | 'getRootNode'> {}
export interface CreateMarqueeReturn extends marquee.Api {}

export function createMarquee(props: Accessor<CreateMarqueeProps>): Accessor<CreateMarqueeReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(marquee.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));

  return () => marquee.connect(service, normalizeProps);
}
