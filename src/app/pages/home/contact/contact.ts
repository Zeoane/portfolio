import { Component, inject, isDevMode, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LINKS } from '../../../data/links';
import { EmailDomainCheck } from './email-domain-check';

type SendState = 'idle' | 'sending';
type Feedback = 'success' | 'error' | 'unknownDomain';

/** Translation keys of the feedback texts. */
const FEEDBACK_KEYS: Record<Feedback, string> = {
  success: 'contact.success',
  error: 'contact.failure',
  unknownDomain: 'contact.unknownDomain',
};

/** Letters with single spaces, hyphens, apostrophes or dots in between, no digits. */
const NAME_PATTERN = /^\s*\p{L}+(?:[ '’.-]+\p{L}+)*\.?\s*$/u;

/** Realistic email: dotted local part, domain labels and a 2–24 letter top-level domain. */
const EMAIL_PATTERN =
  /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

/** Maximum lengths of the text fields. */
const MAX_LENGTH = { name: 50, email: 254, message: 1000 } as const;

/** Small static file that receives the Netlify form post. */
const FORM_ENDPOINT = '/__forms.html';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss', './contact-form.scss'],
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly domainCheck = inject(EmailDomainCheck);
  protected readonly links = LINKS;
  protected readonly maxLength = MAX_LENGTH;
  protected readonly state = signal<SendState>('idle');
  protected readonly feedback = signal<Feedback | null>(null);
  protected readonly feedbackVisible = signal(false);
  private feedbackTimer?: ReturnType<typeof setTimeout>;

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(MAX_LENGTH.name),
        Validators.pattern(NAME_PATTERN),
      ],
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.maxLength(MAX_LENGTH.email),
        Validators.pattern(EMAIL_PATTERN),
      ],
    ],
    message: [
      '',
      [Validators.required, Validators.minLength(10), Validators.maxLength(MAX_LENGTH.message)],
    ],
    privacy: [false, Validators.requiredTrue],
  });

  /** Shows an error once the field was left invalid. */
  protected showError(field: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  /** Returns the error text key for the name field. */
  protected nameErrorKey(): string {
    const control = this.form.controls.name;
    const filled = control.value.trim().length >= 2;
    return filled && control.hasError('pattern') ? 'contact.nameInvalid' : 'contact.nameError';
  }

  /** Shows the check mark once the field is valid. */
  protected isDone(field: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.valid && control.touched;
  }

  /** Validates the form and sends it. */
  protected submit(): void {
    if (this.form.invalid || this.state() === 'sending') {
      this.form.markAllAsTouched();
      return;
    }
    this.state.set('sending');
    this.domainCheck
      .acceptsMail(this.form.controls.email.value)
      .subscribe((ok) => (ok ? this.dispatch() : this.finish('unknownDomain')));
  }

  /** Returns the translation key of the current feedback. */
  protected feedbackKey(): string {
    const feedback = this.feedback();
    return feedback ? FEEDBACK_KEYS[feedback] : '';
  }

  /** Sends for real or, on the local dev server, simulates it. */
  private dispatch(): void {
    if (isDevMode()) this.simulateSend();
    else this.send();
  }

  /** Simulates sending on the local dev server without Netlify. */
  private simulateSend(): void {
    console.info('[Kontakt] Testmodus, nichts gesendet:', this.form.getRawValue());
    setTimeout(() => this.finish('success'), 600);
  }

  /** Posts the form to Netlify Forms. */
  private send(): void {
    this.http
      .post(FORM_ENDPOINT, this.formBody(), {
        headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }),
        responseType: 'text',
      })
      .subscribe({ next: () => this.finish('success'), error: () => this.finish('error') });
  }

  /** Builds the url-encoded form body with trimmed values. */
  private formBody(): string {
    const { name, email, message } = this.form.getRawValue();
    const trimmed = { name: name.trim(), email: email.trim(), message: message.trim() };
    return new URLSearchParams({ 'form-name': 'contact', ...trimmed, privacy: 'ja' }).toString();
  }

  /** Shows the send result for 7 seconds and resets the form on success. */
  private finish(result: Feedback): void {
    this.state.set('idle');
    if (result === 'success') this.form.reset();
    this.feedback.set(result);
    this.feedbackVisible.set(true);
    clearTimeout(this.feedbackTimer);
    this.feedbackTimer = setTimeout(() => this.feedbackVisible.set(false), 7000);
  }
}
