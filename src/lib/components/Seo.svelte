<script lang="ts">
	import { page } from '$app/stores';
	import { defaultDescription, ogImageAlt, siteUrl, titleSuffix } from '@data/app';

	export let title: string;
	export let description: string = defaultDescription;

	// The live server serves every page with a trailing slash, so canonical URLs use one too.
	$: path = ($page.route.id ?? '/').replace('[slug]', $page.params.slug ?? '');
	$: canonical = path === '/' ? `${siteUrl}/` : `${siteUrl}${path}/`;

	const image = `${siteUrl}/og-image.jpg`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={titleSuffix} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ogImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
