<script lang="ts" module>
import {
	SITE_AUTHOR,
	SITE_AUTHOR_URL,
	SITE_NAME,
	SITE_ORIGIN,
	SITE_REPOSITORY,
} from '@config/site';
import type {Graph, Thing} from 'schema-dts';
import packageJson from 'ui-ingredients/package.json';

const home = `${SITE_ORIGIN}/`;
const image = `${home}social-preview.png`;
const homeTitle = `${SITE_NAME} — Headless components for Svelte`;
const imageAlt = `${homeTitle} 5, with a grid of interface controls`;
const summary =
	'Build accessible interfaces with unstyled Svelte 5 components. Compose the parts, customize the markup, and style them with your own CSS.';
const website = {'@id': `${home}#website`};
const author = {'@id': `${home}#author`};
const library = {'@id': `${home}#library`};
const entities: Thing[] = [
	{
		...website,
		'@type': 'WebSite',
		name: SITE_NAME,
		url: home,
		inLanguage: 'en',
	},
	{
		...author,
		'@type': 'Person',
		name: packageJson.author.name,
		alternateName: SITE_AUTHOR,
		url: SITE_AUTHOR_URL,
	},
	{
		...library,
		'@type': 'SoftwareSourceCode',
		name: SITE_NAME,
		url: home,
		description: summary,
		image,
		author,
		isPartOf: website,
		codeRepository: SITE_REPOSITORY,
		version: packageJson.version,
		license: 'https://opensource.org/license/mit/',
		programmingLanguage: ['Svelte', 'TypeScript'],
	},
];

interface Doc {
	title: string;
	description: string;
	permalink: string;
}
</script>

<script lang="ts">
let {doc}: {doc?: Doc} = $props();
const page = $derived.by(() => {
	if (!doc) return {title: homeTitle, canonical: home, description: summary};
	const component = doc.permalink.startsWith('/components/');
	const title = component
		? `Svelte ${doc.title} Component`
		: `${doc.title} in Svelte 5`;
	return {
		title: `${title} | ${SITE_NAME}`,
		canonical: `${SITE_ORIGIN}${doc.permalink}`,
		description: doc.description,
	};
});
const structuredData = $derived.by(() => {
	const nodes = [...entities];
	if (doc) {
		const breadcrumb = {'@id': `${page.canonical}#breadcrumbs`};
		nodes.push(
			{
				...breadcrumb,
				'@type': 'BreadcrumbList',
				itemListElement: [
					{'@type': 'ListItem', position: 1, name: SITE_NAME, item: home},
					{
						'@type': 'ListItem',
						position: 2,
						name: doc.title,
						item: page.canonical,
					},
				],
			},
			{
				'@type': 'TechArticle',
				'@id': `${page.canonical}#article`,
				headline: page.title,
				description: page.description,
				url: page.canonical,
				mainEntityOfPage: {
					'@type': 'WebPage',
					'@id': page.canonical,
					breadcrumb,
				},
				image,
				inLanguage: 'en',
				author,
				about: library,
				isPartOf: website,
			},
		);
	}
	const graph: Graph = {'@context': 'https://schema.org', '@graph': nodes};
	// Prevent embedded markup in a description from closing the script.
	return JSON.stringify(graph).replaceAll('<', '\\u003c');
});
</script>

<svelte:head>
	<title>{page.title}</title>
	<link rel="canonical" href={page.canonical}>
	<meta name="description" content={page.description}>
	<meta name="robots" content="index,follow,max-image-preview:large">
	<meta property="og:type" content={doc ? 'article' : 'website'}>
	<meta property="og:title" content={page.title}>
	<meta property="og:description" content={page.description}>
	<meta property="og:site_name" content={SITE_NAME}>
	<meta property="og:url" content={page.canonical}>
	<meta property="og:image" content={image}>
	<meta property="og:image:type" content="image/png">
	<meta property="og:image:alt" content={imageAlt}>
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta property="og:locale" content="en_US">
	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content={page.title}>
	<meta name="twitter:description" content={page.description}>
	<meta name="twitter:image" content={image}>
	<meta name="twitter:image:alt" content={imageAlt}>
	{@html `<script type="application/ld+json">${structuredData}</script>`}
</svelte:head>
