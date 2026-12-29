<script lang="ts">
	import { titleSuffix } from '@data/app';
	import { useTitle } from '$lib/utils/helpers';
	import Seo from './Seo.svelte';

	export let title: string;
	export let description: string | undefined = undefined;
</script>

<Seo title={useTitle(title, titleSuffix)} {description} />
