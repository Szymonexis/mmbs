import { Braces, Check, MessageCircle, Palette } from '@lucide/svelte';
import type { TranslationDictionary } from '$i18n';

type WhyPoints = TranslationDictionary['faq']['why']['points'];

export const WHY_POINT_ICONS = [Palette, MessageCircle, Braces, Check] as const satisfies {
	length: WhyPoints['length'];
};
