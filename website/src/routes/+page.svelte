<script lang="ts">
import Metadata from '@components/Metadata.svelte';
import {
	ArrowRightIcon,
	Grid01Icon,
	HeartIcon,
} from '@untitled-theme/icons-svelte';
import packageJson from 'ui-ingredients/package.json';

const action =
	'inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:focus-visible:outline-pink-400';
</script>

<svelte:head>
	<title>UI Ingredients — Headless components for Svelte</title>
</svelte:head>
<Metadata
	title="Headless components for Svelte"
	description="Build accessible interfaces with unstyled Svelte 5 components. Compose the parts, customize the markup, and style them with your own CSS."
/>

<div
	class="relative isolate flex min-h-dvh flex-col text-neutral-950 dark:text-neutral-50"
>
	<div aria-hidden="true" class="backdrop"></div>
	<main
		class="mx-auto flex w-full max-w-6xl grow flex-col justify-center px-5 py-10 sm:px-8"
	>
		<section class="flex flex-col items-center text-center">
			<span
				class="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-pink-400/25 dark:bg-pink-400/5 dark:text-pink-300"
			>
				UI Ingredients v{packageJson.version}
			</span>
			<h1
				class="mt-7 text-balance font-lexend text-[clamp(2.5rem,7.2vw,5.5rem)] leading-[1.08] font-semibold tracking-[-0.055em]"
			>
				Headless components<br>for
				<span class="relative inline-block">
					<span
						class="bg-linear-to-r from-indigo-700 via-violet-600 to-pink-600 bg-clip-text text-transparent dark:from-indigo-300 dark:via-violet-300 dark:to-pink-400"
						>Svelte</span
					>
					<svg
						aria-hidden="true"
						viewBox="0 0 240 14"
						class="absolute top-full left-0 w-full fill-indigo-500 dark:fill-pink-400"
					>
						<path d="M2 11Q101 -8 237 7Q240 8 238 10Q118 1 3 14Q0 14 2 11Z" />
					</svg>
				</span>
			</h1>
			<p
				class="mt-9 max-w-xl text-pretty leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"
			>
				Build accessible interfaces with unstyled Svelte 5 components. You
				control the markup and CSS. UI Ingredients handles focus, keyboard
				interactions, and ARIA.
			</p>
			<div
				class="mt-9 flex w-full max-w-xs flex-col justify-center gap-3 min-[480px]:max-w-none min-[480px]:flex-row"
			>
				<a
					href="/overview/getting-started"
					class={[
						action,
						'group bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200',
					]}
				>
					Get started
					<ArrowRightIcon
						aria-hidden="true"
						class="size-4.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
					/>
				</a>
				<a
					href="/components/accordion"
					class={[
						action,
						'border border-neutral-300 bg-white/60 hover:border-neutral-400 hover:bg-white dark:border-neutral-700 dark:bg-neutral-900/60 dark:hover:border-neutral-500 dark:hover:bg-neutral-900',
					]}
				>
					<Grid01Icon aria-hidden="true" class="size-4.5" />
					Browse components
				</a>
			</div>
		</section>
	</main>
	<footer
		class="flex items-center justify-center gap-1 pb-7 text-xs text-neutral-600 dark:text-neutral-400"
	>
		Made with
		<svg aria-hidden="true" class="absolute size-0">
			<defs>
				<linearGradient id="heart-gradient">
					<stop
						stop-color="currentColor"
						class="text-indigo-700 dark:text-indigo-300"
					/>
					<stop
						offset="50%"
						stop-color="currentColor"
						class="text-violet-600 dark:text-violet-300"
					/>
					<stop
						offset="100%"
						stop-color="currentColor"
						class="text-pink-600 dark:text-pink-400"
					/>
				</linearGradient>
			</defs>
		</svg>
		<HeartIcon
			aria-hidden="true"
			class="mx-0.5 size-3.5"
			stroke="url(#heart-gradient)"
		/>
		<span class="sr-only">love</span>
		by
		<a
			href="https://jpcalvo.vercel.app"
			target="_blank"
			rel="noopener noreferrer"
			class="font-medium text-neutral-900 transition-colors hover:text-indigo-700 focus-visible:outline-offset-4 dark:text-neutral-100 dark:hover:text-pink-300"
			>JP Calvo</a
		>
	</footer>
</div>

<style>
.backdrop {
	position: absolute;
	inset: 0 0 auto;
	z-index: -1;
	height: min(44rem, 100%);
	background:
		radial-gradient(ellipse at 32% 30%, rgb(99 102 241 / 10%), transparent 50%),
		radial-gradient(ellipse at 70% 35%, rgb(236 72 153 / 7%), transparent 46%);
	mask-image: linear-gradient(black 50%, transparent);
}
.backdrop::after {
	content: "";
	position: absolute;
	inset: 0;
	background-image:
		linear-gradient(currentColor 1px, transparent 1px),
		linear-gradient(90deg, currentColor 1px, transparent 1px);
	background-size: 48px 48px;
	background-position: center;
	opacity: 0.045;
	mask-image: radial-gradient(ellipse, transparent 15%, black 75%);
}
@media (forced-colors: active) {
	h1 span {
		color: CanvasText;
	}
}
</style>
