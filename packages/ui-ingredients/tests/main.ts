import {mount} from 'svelte';
import '../src/app.css';

const component = location.pathname.slice(1);

if (component) {
  const {default: Fixture} = await import(`./${component}/${component}.svelte`);
  if (new URLSearchParams(location.search).has('fieldset')) {
    const {default: WithFieldset} = await import('./WithFieldset.svelte');
    mount(WithFieldset, {target: document.body, props: {Fixture}});
  } else {
    mount(Fixture, {target: document.body});
  }
}
