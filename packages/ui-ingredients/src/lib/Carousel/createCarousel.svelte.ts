import * as carousel from '@zag-js/carousel';
import {normalizeProps, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateCarouselProps extends Omit<carousel.Props, 'dir' | 'getRootNode'> {}

export interface CreateCarouselReturn extends carousel.Api {}

export function createCarousel(
  props: Accessor<CreateCarouselProps>,
): Accessor<CreateCarouselReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(carousel.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));

  return () => carousel.connect(service, normalizeProps);
}
