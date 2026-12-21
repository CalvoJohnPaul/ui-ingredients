<script lang="ts">
import {AngleSlider} from '@lib/AngleSlider/index.js';

let label = $state<HTMLLabelElement | null>(null);
let control = $state<HTMLDivElement | null>(null);
let thumb = $state<HTMLDivElement | null>(null);
let input = $state<HTMLInputElement | null>(null);
let group = $state<HTMLDivElement | null>(null);
let marker = $state<HTMLDivElement | null>(null);
let valueText = $state<HTMLSpanElement | null>(null);
</script>

<form>
	<AngleSlider.Root name="level" defaultValue={30} step={5}>
		<AngleSlider.Label bind:ref={label}>Level</AngleSlider.Label>
		<AngleSlider.Control bind:ref={control}>
			<AngleSlider.Thumb bind:ref={thumb} />
			<AngleSlider.HiddenInput bind:ref={input} />
			<AngleSlider.MarkerGroup bind:ref={group}>
				<AngleSlider.Marker value={90} bind:ref={marker} />
			</AngleSlider.MarkerGroup>
		</AngleSlider.Control>
		<AngleSlider.ValueText bind:ref={valueText} />
	</AngleSlider.Root>
</form>
<output
	>{[
		label?.dataset.part,
		control?.dataset.part,
		thumb?.dataset.part,
		input?.type,
		group?.dataset.part,
		marker?.dataset.part,
		valueText?.dataset.part,
	].join(',')}</output
>
