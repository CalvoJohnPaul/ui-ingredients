<script lang="ts">
import {Carousel} from '@lib/Carousel/index.js';
let current = $state(0);
</script>

<Carousel.Root
	slideCount={3}
	slidesPerPage={1}
	onPageChange={(d) => (current = d.page)}
>
	<Carousel.ItemGroup>
		{#each ['First', 'Second', 'Third'] as slide, index}
			<Carousel.Item {index}>{slide}</Carousel.Item>
		{/each}
	</Carousel.ItemGroup>
	<Carousel.Control>
		<Carousel.PrevTrigger>Previous</Carousel.PrevTrigger>
		<Carousel.IndicatorGroup>
			{#each [0, 1, 2] as index}
				<Carousel.Indicator {index} />
			{/each}
		</Carousel.IndicatorGroup>
		<Carousel.NextTrigger>Next</Carousel.NextTrigger>
	</Carousel.Control>
</Carousel.Root>
<output>{current + 1}</output>
