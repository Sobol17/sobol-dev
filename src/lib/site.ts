export interface SiteInfo {
	name: string;
	telegram: { handle: string; href: string };
	email: string;
}

const handle = import.meta.env.VITE_SITE_TELEGRAM || '@soboldev';

export const SITE = {
	operator: import.meta.env.VITE_SITE_OPERATOR,
	inn: import.meta.env.VITE_SITE_INN,
	ogrnip: import.meta.env.VITE_SITE_OGRNIP,
	max: import.meta.env.VITE_SITE_MAX,
	phone: import.meta.env.VITE_SITE_PHONE,
	phoneDisplay: import.meta.env.VITE_SITE_PHONE_DISPLAY,
	name: 'ZvenoLab',
	nameRu: 'ЗвеноЛаб',
	telegram: { handle, href: 'https://t.me/' + handle.replace(/^@/, '') },
	email: import.meta.env.VITE_SITE_EMAIL || 'hello@soboldev.ru'
} satisfies SiteInfo & Record<string, unknown>;
