import { resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';
import type { TranslationDictionary } from '$i18n';

export const HEADER_ITEMS: {
	label: keyof TranslationDictionary['header']['nav'];
	href: ResolvedPathname;
	cta?: boolean;
}[] = [
	{ label: 'home', href: resolve('/') },
	{ label: 'services', href: resolve('/services') },
	{ label: 'portfolio', href: resolve('/portfolio') },
	{ label: 'faq', href: resolve('/faq') },
	{ label: 'contactUs', href: resolve('/#contactUs'), cta: true }
];
