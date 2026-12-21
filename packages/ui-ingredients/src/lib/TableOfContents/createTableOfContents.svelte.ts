import {normalizeProps, type PropTypes, useMachine} from '@zag-js/svelte';
import * as tableOfContents from '@zag-js/toc';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateTableOfContentsProps
  extends Omit<tableOfContents.Props, 'dir' | 'getRootNode'> {}
export interface CreateTableOfContentsReturn extends tableOfContents.Api<PropTypes> {}

export function createTableOfContents(
  props: Accessor<CreateTableOfContentsProps>,
): Accessor<CreateTableOfContentsReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(tableOfContents.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));

  return () => tableOfContents.connect(service, normalizeProps);
}
