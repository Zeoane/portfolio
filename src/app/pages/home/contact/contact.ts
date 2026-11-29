import { Component, inject, isDevMode, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LINKS } from '../../../data/links';

type SendState = 'idle' | 'sending' | 'success' | 'error';

/** Email pattern that requires a domain with a dot. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss', './contact-form.scss'],
})
export class Contact {
  private readonly http = inject(HttpClient);
  protected readonly links = LINKS;
  protected readonly state = signal<SendState>('idle');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    privacy: [false, Validators.requiredTrue],
  });

  /** Shows an error once the field was left invalid. */
  protected showError(field: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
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
    if (isDevMode()) this.simulateSend();
    else this.send();
  }

  /** Simulates sending on the local dev server without Netlify. */
  private simulateSend(): void {
    console.info('[Kontakt] Testmodus, nichts gesendet:', this.form.getRawValue());
    setTimeout(() => this.finish(true), 600);
  }

  /** Posts the form to Netlify Forms. */
  private send(): void {
    const { name, email, message } = this.form.getRawValue();
    const body = new URLSearchParams({ 'form-name': 'contact', name, email, message, privacy: 'ja' }).toString();
    this.http
      .post('/', body, {
        headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }),
        responseType: 'text',
      })
      .subscribe({ next: () => this.finish(true), error: () => this.finish(false) });
  }

  /** Shows the send result and resets the form on success. */
  private finish(success: boolean): void {
    this.state.set(success ? 'success' : 'error');
    if (success) this.form.reset();
    setTimeout(() => this.state.set('idle'), 6000);
  }
}
