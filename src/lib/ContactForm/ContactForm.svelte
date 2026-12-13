<script lang="ts">
	import { isEmpty, isNil } from 'lodash-es';
	import { onDestroy } from 'svelte';
	import { createForm } from 'svelte-forms-lib';
	import { Check, LoaderCircle, MessageCircle, Send } from '@lucide/svelte';
	import { PUBLIC_RECAPTCHA_SITE_KEY } from '$env/static/public';
	import { t } from '$i18n';
	import { padNumber } from '$shared/format';
	import { RecaptchaAction } from '$shared/recaptcha-action';
	import { sendEmailRequest } from './contact-form.remote';
	import {
		CONTACT_FORM_FIELDS,
		CONTACT_FORM_ROWS,
		CONTACT_FORM_SCHEMA,
		type ContactFormField,
		type ContactFormValue
	} from './model';

	let isValid = $state(false);
	let isLoading = $state(false);
	let submitError = $state(false);
	let isSent = $state(false);

	const formInitialValue: ContactFormValue = {
		name: '',
		companyName: '',
		email: '',
		phone: '',
		message: ''
	};

	const {
		form,
		errors,
		touched,
		state: formState,
		handleChange,
		handleSubmit,
		handleReset
	} = createForm({
		initialValues: formInitialValue,
		validationSchema: CONTACT_FORM_SCHEMA,
		onSubmit: async function (formValue) {
			isLoading = true;
			submitError = false;
			isSent = false;

			grecaptcha.enterprise.ready(async () => {
				try {
					const reCaptchaToken = await grecaptcha.enterprise.execute(PUBLIC_RECAPTCHA_SITE_KEY, {
						action: RecaptchaAction.CONTACT_FORM_REQUEST
					});

					await sendEmailRequest({ ...formValue, reCaptchaToken });

					handleReset();
					isSent = true;
				} catch {
					submitError = true;
				} finally {
					isLoading = false;
				}
			});
		}
	});

	function getFieldError(key: keyof ContactFormValue): string | undefined {
		const error = $errors[key];
		if (!$touched[key] || !error) return undefined;

		const messages = $t.contactForm.form[key].errors as Record<string, string>;
		return messages[error] ?? error;
	}

	function getFieldNumber(key: keyof ContactFormValue): string {
		return padNumber(CONTACT_FORM_FIELDS.findIndex((field) => field.key === key) + 1);
	}

	const unsub = formState.subscribe(({ errors, form, ...formState }) => {
		const hasErrors = Object.values(errors).some((error) => !isEmpty(error));
		const hasMissingValues = Object.values(form).some((value) => isEmpty(value) || isNil(value));

		isValid = formState.isValid && !hasMissingValues && !hasErrors;
	});

	onDestroy(() => {
		unsub();
	});
</script>

{#snippet formField({ key, type, autocomplete }: ContactFormField)}
	{@const id = `contact-form-${key}`}
	{@const errorId = `${id}-error`}
	{@const error = getFieldError(key)}
	<div class="field">
		<label for={id}>
			<b aria-hidden="true">{getFieldNumber(key)}</b>
			{$t.contactForm.form[key].label}
		</label>

		{#if type === 'textarea'}
			<textarea
				{id}
				name={key}
				rows="4"
				required
				placeholder={$t.contactForm.form[key].placeholder}
				aria-invalid={!!error}
				aria-describedby={error ? errorId : undefined}
				bind:value={$form[key]}
				onchange={handleChange}
				onblur={handleChange}
			></textarea>
		{:else}
			<input
				{id}
				name={key}
				{type}
				{autocomplete}
				required
				placeholder={$t.contactForm.form[key].placeholder}
				aria-invalid={!!error}
				aria-describedby={error ? errorId : undefined}
				bind:value={$form[key]}
				onchange={handleChange}
				onblur={handleChange}
			/>
		{/if}

		{#if error}
			<small id={errorId} class="field-error">{error}</small>
		{/if}
	</div>
{/snippet}

<form
	id="contactUs"
	class="contact-form"
	aria-labelledby="contact-form-title"
	novalidate
	onsubmit={handleSubmit}
	oninput={() => (isSent = false)}
>
	<div class="form-doodle" aria-hidden="true"><MessageCircle /></div>

	<div class="form-heading">
		<p class="form-kicker">{$t.contactForm.kicker}</p>
		<h3 id="contact-form-title">{$t.contactForm.title}</h3>
		<p class="form-lead">{$t.contactForm.lead}</p>
	</div>

	<div class="form-fields">
		{#each CONTACT_FORM_ROWS as row, rowIndex (rowIndex)}
			<div class={{ 'form-pair': row.length > 1 }}>
				{#each row as field (field.key)}
					{@render formField(field)}
				{/each}
			</div>
		{/each}
	</div>

	<p class="form-success" role="status">
		{#if isSent}
			<Check aria-hidden="true" />
			{$t.contactForm.success}
		{/if}
	</p>

	{#if submitError}
		<p class="form-error" role="alert">{$t.contactForm.submitError}</p>
	{/if}

	<div class="form-action">
		<small>{$t.contactForm.responseTime}</small>

		<button type="submit" disabled={!isValid || isLoading}>
			{$t.contactForm.button}
			{#if isLoading}
				<LoaderCircle class="animate-spin" aria-hidden="true" />
			{:else}
				<Send aria-hidden="true" />
			{/if}
		</button>
	</div>
</form>

<style>
	.contact-form {
		position: relative;
		min-width: 340px;
		padding: 30px 30px 27px;
		transform: rotate(0.25deg);
		border: 3px solid var(--color-mmbs-blue);
		border-radius: 9px 13px 8px 11px;
		background:
			radial-gradient(rgb(17 35 175 / 0.09) 1px, transparent 1px) right 20px top 18px / 12px 12px
				no-repeat,
			var(--color-paper);
		box-shadow: 9px 10px 0 var(--color-mmbs-red);
	}

	.contact-form::before {
		position: absolute;
		top: -9px;
		left: 9%;
		width: 34%;
		height: 12px;
		transform: rotate(-2deg);
		border-top: 3px solid var(--color-mmbs-red);
		border-radius: 50%;
		background: var(--color-paper);
		content: '';
	}

	.form-doodle {
		position: absolute;
		top: 20px;
		right: 24px;
		color: var(--color-mmbs-red);
		line-height: 1;
	}

	.form-doodle :global(svg) {
		width: 28px;
		height: 28px;
		stroke-width: 1.8;
	}

	.form-heading {
		padding-right: 35px;
	}

	.form-kicker {
		margin-bottom: 8px;
		color: var(--color-mmbs-red);
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 1.4px;
		text-transform: uppercase;
	}

	.form-heading h3 {
		margin-bottom: 10px;
		color: var(--color-mmbs-blue);
		font-family: var(--font-unbounded);
		font-size: 25px;
	}

	.form-lead {
		margin-bottom: 25px;
		font-size: 14px;
		line-height: 1.45;
	}

	.form-fields {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.form-pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 17px;
	}

	.field {
		display: flex;
		min-width: 0;
		flex-direction: column;
		color: var(--color-mmbs-blue);
	}

	.field label {
		margin-bottom: 4px;
		font-size: 15px;
		font-weight: 500;
	}

	.field label b {
		margin-right: 6px;
		color: var(--color-mmbs-red);
		font-size: 13px;
		letter-spacing: 0.5px;
	}

	.field input,
	.field textarea {
		width: 100%;
		padding: 8px 2px 9px;
		border: 0;
		border-bottom: 2px solid rgb(17 35 175 / 0.75);
		border-radius: 0;
		outline: 0;
		background: transparent;
		box-shadow: none;
		color: var(--color-ink);
		font-size: 14px;
		line-height: 1.5;
		resize: none;
		transition:
			border-color 0.2s ease,
			padding-left 0.2s ease;
	}

	.field input::placeholder,
	.field textarea::placeholder {
		color: #6f7180;
		opacity: 1;
	}

	.field input:focus,
	.field textarea:focus {
		padding-left: 7px;
		border-bottom-color: var(--color-mmbs-red);
	}

	.field input[aria-invalid='true'],
	.field textarea[aria-invalid='true'] {
		border-bottom-color: var(--color-mmbs-red);
	}

	.field input[aria-invalid='true']:focus,
	.field textarea[aria-invalid='true']:focus {
		padding-bottom: 7px;
		border-bottom-width: 4px;
	}

	.field-error {
		margin-top: 5px;
		color: var(--color-mmbs-red);
		font-size: 12px;
		line-height: 1.35;
	}

	.form-success:not(:empty) {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-top: 22px;
		color: var(--color-mmbs-blue);
		font-size: 14px;
		font-weight: 600;
		line-height: 1.4;
	}

	.form-success :global(svg) {
		width: 18px;
		height: 18px;
		flex: none;
		color: var(--color-mmbs-red);
	}

	.form-error {
		margin-top: 22px;
		color: var(--color-mmbs-red);
		font-size: 14px;
		line-height: 1.4;
	}

	.form-action {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-top: 25px;
	}

	.form-action small {
		max-width: 170px;
		color: #696b78;
		font-size: 11px;
		line-height: 1.35;
	}

	.form-action button {
		display: inline-flex;
		min-height: 45px;
		flex: none;
		align-items: center;
		gap: 10px;
		padding: 9px 13px;
		border: 2px solid var(--color-mmbs-blue);
		border-radius: 4px;
		background: var(--color-mmbs-blue);
		box-shadow: 4px 4px 0 var(--color-mmbs-red);
		color: white;
		font-weight: 600;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			background 0.2s ease,
			opacity 0.2s ease;
	}

	.form-action button :global(svg) {
		width: 18px;
		height: 18px;
	}

	.form-action button:hover:not(:disabled) {
		transform: translate(2px, 2px);
		background: #0d1d96;
		box-shadow: 2px 2px 0 var(--color-mmbs-red);
	}

	.form-action button:disabled {
		cursor: not-allowed;
		opacity: 0.65;
	}

	@media (max-width: 900px) {
		.contact-form {
			width: min(100%, 560px);
			margin: auto;
		}
	}

	@media (max-width: 600px) {
		.contact-form {
			min-width: 0;
		}

		.form-pair {
			grid-template-columns: 1fr;
		}

		.form-action {
			align-items: flex-start;
			flex-direction: column;
		}

		.form-action small {
			max-width: none;
		}
	}
</style>
