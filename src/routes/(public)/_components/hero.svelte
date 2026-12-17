<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { SITE } from '$lib/site';
	import { Button } from '$lib/ui';
	import Arrow from '$lib/components/arrow.svelte';
	import AutomationArt from './automation-art.svelte';
	import { COPY } from '../landing-content';

	const { titleStart, titleWords, titleAccent, titleLabel } = COPY.hero;
	const typeMs = 90;
	const eraseMs = 42;
	const gapMs = 170;
	const holdMs = 3000;
	let heading: HTMLHeadingElement;
	let paused = $state(false);
	let visible = $state(false);
	let ready = $state(false);
	let index = $state(0);
	let count = $state(0);
	let erasing = $state(false);
	const word = $derived(titleWords[index] ?? titleWords[0]);
	const complete = $derived(count === word.length);
	const animate = $derived(ready && !prefersReducedMotion.current);

	onMount(() => {
		const observer = new IntersectionObserver(([entry]) => {
			visible = !!entry?.isIntersecting;
		});
		observer.observe(heading);
		ready = true;
		return () => observer.disconnect();
	});

	function nextDelay(length: number) {
		if (complete) return holdMs;
		if (erasing) return eraseMs;
		if (length === 0) return gapMs;
		return length === 1 || length === word.length - 1 ? typeMs + 35 : typeMs;
	}

	function advance() {
		if (complete) erasing = true;
		if (erasing) {
			count -= 1;
			if (count === 0) {
				index = (index + 1) % titleWords.length;
				erasing = false;
			}
		} else {
			count += 1;
		}
	}

	$effect(() => {
		if (!animate || !visible || paused) return;
		const timer = setTimeout(advance, nextDelay(count));
		return () => clearTimeout(timer);
	});
</script>

<section class="hero wrap" aria-labelledby="hero-title">
	<div class="hero-copy">
		<h1
			bind:this={heading}
			id="hero-title"
			class="hero-title"
			aria-label={SITE.nameRu + '. ' + titleLabel}
		>
			<span class="block">{SITE.nameRu}.</span>
			<span>{titleStart}</span>
			<span class="word" class:ready class:animate class:complete class:paused={paused || !visible}>
				{#if animate}
					{#each word.slice(0, count) as letter, i (i)}<span>{letter}</span>{/each}
				{:else}
					{titleWords[0]}
				{/if}
			</span>
			<span class="block text-accent">{titleAccent}</span>
		</h1>
		<p class="hero-description">{COPY.hero.description}</p>
		<Button href="#brief" size="lg" class="button button-primary"
			>{COPY.hero.primaryCta}<Arrow /></Button
		>
	</div>
	<AutomationArt bind:paused />
</section>

<style>
	/* Avoid flashing the complete word before hydration. Reveal it if JS fails to load. */
	@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
		.word:not(.ready) {
			animation: wait-for-typing 2s step-end;
		}
	}
	@keyframes wait-for-typing {
		from {
			opacity: 0;
		}
	}
	.animate > span {
		animation: reveal-letter 140ms ease-out;
	}
	@keyframes reveal-letter {
		from {
			opacity: 0.25;
		}
	}
	.animate::after {
		content: '';
		display: inline-block;
		width: max(2px, 0.045em);
		height: 0.86em;
		margin-left: 0.08em;
		border-radius: var(--radius-pill);
		vertical-align: -0.1em;
		background: var(--color-accent);
	}
	.animate.complete::after {
		animation: blink 1.5s ease-in-out infinite;
	}
	.word.paused::after,
	.paused > span {
		animation-play-state: paused;
	}
	@keyframes blink {
		50% {
			opacity: 0.12;
		}
	}
</style>
