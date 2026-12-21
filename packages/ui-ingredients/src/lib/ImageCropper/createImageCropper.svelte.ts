import * as imageCropper from '@zag-js/image-cropper';
import {normalizeProps, type PropTypes, useMachine} from '@zag-js/svelte';
import {getEnvironmentContext} from '../EnvironmentProvider/EnvironmentProviderContext.svelte.js';
import {getLocaleContext} from '../LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from '../types.js';

export interface CreateImageCropperProps extends Omit<imageCropper.Props, 'dir' | 'getRootNode'> {}
export interface CreateImageCropperReturn extends imageCropper.Api<PropTypes> {}

export function createImageCropper(
  props: Accessor<CreateImageCropperProps>,
): Accessor<CreateImageCropperReturn> {
  const locale = getLocaleContext();
  const environment = getEnvironmentContext();

  const service = useMachine(imageCropper.machine, () => ({
    dir: locale?.().dir,
    getRootNode: environment?.().getRootNode,
    ...props(),
  }));

  return () => imageCropper.connect(service, normalizeProps);
}
