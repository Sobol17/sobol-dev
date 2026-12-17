import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function mountMotion(): () => void {
	gsap.registerPlugin(ScrollTrigger);
	const media = gsap.matchMedia();
	media.add('(prefers-reduced-motion: no-preference)', () => {
		const context = gsap.context(() => {
			gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
				gsap.from(element, {
					y: 20,
					opacity: 0,
					duration: 0.6,
					ease: 'power2.out',
					scrollTrigger: { trigger: element, start: 'top 94%', once: true }
				});
			});
		});
		return () => context.revert();
	});
	media.add('(min-width: 1100px) and (prefers-reduced-motion: no-preference)', () => {
		const context = gsap.context(() => {
			ScrollTrigger.create({
				trigger: '.partnership',
				start: 'top 120px',
				end: 'bottom bottom',
				pin: '.about-heading',
				pinSpacing: false
			});
			gsap.utils.toArray<HTMLElement>('.case-image').forEach((element) =>
				gsap.from(element, {
					scale: 0.96,
					scrollTrigger: { trigger: element, start: 'top bottom', end: 'top 55%', scrub: true }
				})
			);
		});
		return () => context.revert();
	});
	return () => media.revert();
}
