import type { HTMLInputAttributes } from 'svelte/elements';
import * as yup from 'yup';

// Messages are dictionary error keys (contactForm.form.<field>.errors.*), resolved per locale in the component.
export const CONTACT_FORM_SCHEMA = yup.object().shape({
	name: yup.string().required('required'),
	companyName: yup.string().required('required'),
	email: yup.string().email('invalid').required('required'),
	phone: yup
		.string()
		.trim()
		.matches(/^[\d+\-\s]+$/, { message: 'invalid', excludeEmptyString: true })
		.required('required'),
	message: yup.string().required('required')
});

export type ContactFormValue = yup.InferType<typeof CONTACT_FORM_SCHEMA>;

export type ContactFormField = {
	key: keyof ContactFormValue;
	type: 'text' | 'email' | 'tel' | 'textarea';
	autocomplete?: HTMLInputAttributes['autocomplete'];
};

export const CONTACT_FORM_ROWS: ContactFormField[][] = [
	[{ key: 'name', type: 'text', autocomplete: 'name' }],
	[{ key: 'companyName', type: 'text', autocomplete: 'organization' }],
	[
		{ key: 'email', type: 'email', autocomplete: 'email' },
		{ key: 'phone', type: 'tel', autocomplete: 'tel' }
	],
	[{ key: 'message', type: 'textarea' }]
];

export const CONTACT_FORM_FIELDS = CONTACT_FORM_ROWS.flat();
