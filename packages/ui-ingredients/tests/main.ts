import {mount} from 'svelte';
import '../src/app.css';

const component = location.pathname.slice(1);

if (component) {
  const {default: Fixture} = await import(`./${component}/${component}.svelte`);
  mount(Fixture, {target: document.body});
}
