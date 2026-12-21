import {mount} from 'svelte';
import '../src/app.css';

const component = location.pathname.slice(1);

if (component) {
  const {default: Fixture} = await import(`./${component}/${component}.svelte`);
  const params = new URLSearchParams(location.search);
  if (params.has('shadow')) {
    const rootNode = document.body.attachShadow({mode: 'open'});
    mount(Fixture, {target: rootNode, props: {rootNode}});
  } else if (params.has('field')) {
    const {default: WithField} = await import('./WithField.svelte');
    mount(WithField, {target: document.body, props: {Fixture}});
  } else if (params.has('fieldset')) {
    const {default: WithFieldset} = await import('./WithFieldset.svelte');
    mount(WithFieldset, {target: document.body, props: {Fixture}});
  } else {
    mount(Fixture, {target: document.body});
  }
  document.body.dataset.ready = component;
}
