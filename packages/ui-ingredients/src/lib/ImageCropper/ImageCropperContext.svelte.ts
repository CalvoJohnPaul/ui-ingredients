import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateImageCropperReturn} from './createImageCropper.svelte.js';

export const [getImageCropperContext, setImageCropperContext] =
  createContext<Accessor<CreateImageCropperReturn>>();
