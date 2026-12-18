import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateAngleSliderReturn} from './createAngleSlider.svelte.js';

export const [getAngleSliderContext, setAngleSliderContext] =
  createContext<Accessor<CreateAngleSliderReturn>>();
