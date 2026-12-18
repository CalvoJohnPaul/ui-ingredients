import {createContext} from 'svelte';
import type {Accessor} from '../types.js';
import type {CreateAvatarReturn} from './createAvatar.svelte.js';

export const [getAvatarContext, setAvatarContext] = createContext<Accessor<CreateAvatarReturn>>();
