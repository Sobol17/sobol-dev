import { SITE } from '$lib/site';

if (
	!SITE.operator ||
	!SITE.inn ||
	!SITE.ogrnip ||
	!SITE.phone ||
	!SITE.phoneDisplay ||
	!SITE.max ||
	!import.meta.env.VITE_SITE_EMAIL ||
	!import.meta.env.VITE_SITE_TELEGRAM
) {
	throw new Error(
		'Set all VITE_SITE_ fields from .env.example in .env.local before building the landing page.'
	);
}

export const prerender = true;
export const trailingSlash = 'always';
