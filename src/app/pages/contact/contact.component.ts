import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfigService } from '../../services/config.service';
import { SeoService } from '../../services/seo.service';
import { ContactService, ConsultationRequest } from '../../services/contact.service';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Contact Us' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Get in Touch</span>
        <h1>Contact Skywave Logistics</h1>
        <p class="page-lead">
          Discuss your logistics, fulfillment, customs clearance, or fleet transportation requirements with our professional B2B advisory team in Saudi Arabia.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 contact-grid">
          
          <!-- Contact Form Column -->
          <div class="form-container">
            <h2>Request a Logistics Consultation</h2>
            <p class="form-sub">Fill in your corporate details below to connect with a Skywave logistics manager.</p>

            <div class="alert alert-success" *ngIf="submitSuccess">
              <strong>Request Received!</strong>
              <p>{{ successMessage }}</p>
            </div>

            <div class="alert alert-info mb-4" *ngIf="!submitSuccess">
              <small><strong>Frontend Abstraction Layer:</strong> Form input validation is active. Connecting to API service handler upon submission.</small>
            </div>

            <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form">
              <div class="form-group">
                <label for="fullName">Full Name <span class="req">*</span></label>
                <input 
                  type="text" 
                  id="fullName" 
                  name="fullName" 
                  [(ngModel)]="formData.fullName" 
                  required 
                  #fullName="ngModel"
                  class="form-control"
                  placeholder="e.g. Abdullah Al-Mansoor">
                <div class="field-error" *ngIf="fullName.invalid && (fullName.dirty || fullName.touched)">
                  Full name is required.
                </div>
              </div>

              <div class="form-group">
                <label for="companyName">Company Name <span class="req">*</span></label>
                <input 
                  type="text" 
                  id="companyName" 
                  name="companyName" 
                  [(ngModel)]="formData.companyName" 
                  required 
                  #companyName="ngModel"
                  class="form-control"
                  placeholder="e.g. Al-Skywave Enterprise Solutions">
                <div class="field-error" *ngIf="companyName.invalid && (companyName.dirty || companyName.touched)">
                  Company name is required.
                </div>
              </div>

              <div class="grid-2 form-row">
                <div class="form-group">
                  <label for="email">Work Email <span class="req">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    [(ngModel)]="formData.email" 
                    required 
                    email 
                    #email="ngModel"
                    class="form-control"
                    placeholder="name@company.sa">
                  <div class="field-error" *ngIf="email.invalid && (email.dirty || email.touched)">
                    Please provide a valid work email.
                  </div>
                </div>

                <div class="form-group">
                  <label for="phone">Phone Number <span class="req">*</span></label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    [(ngModel)]="formData.phone" 
                    required 
                    #phone="ngModel"
                    class="form-control"
                    placeholder="+966 5X XXX XXXX">
                  <div class="field-error" *ngIf="phone.invalid && (phone.dirty || phone.touched)">
                    Phone number is required.
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label for="serviceRequired">Service Required <span class="req">*</span></label>
                <select 
                  id="serviceRequired" 
                  name="serviceRequired" 
                  [(ngModel)]="formData.serviceRequired" 
                  required 
                  #serviceRequired="ngModel"
                  class="form-control">
                  <option value="" disabled selected>Select a Service</option>
                  <option value="Fulfillment Services">Warehouse Fulfillment & WMS</option>
                  <option value="Customs Clearance">Customs Clearance & Advisory</option>
                  <option value="E-Commerce Logistics">E-Commerce Logistics Solutions</option>
                  <option value="B2B Logistics">B2B Commercial Delivery</option>
                  <option value="Same-Day Delivery">Same-Day Business Express</option>
                  <option value="General Consultation">General B2B Consultation</option>
                </select>
                <div class="field-error" *ngIf="serviceRequired.invalid && (serviceRequired.dirty || serviceRequired.touched)">
                  Please select a service category.
                </div>
              </div>

              <div class="form-group">
                <label for="message">Logistics Requirements & Details <span class="req">*</span></label>
                <textarea 
                  id="message" 
                  name="message" 
                  [(ngModel)]="formData.message" 
                  required 
                  rows="4"
                  #message="ngModel"
                  class="form-control"
                  placeholder="Describe your cargo volume, warehousing needs, or customs requirements..."></textarea>
                <div class="field-error" *ngIf="message.invalid && (message.dirty || message.touched)">
                  Please enter details about your inquiry.
                </div>
              </div>

              <button 
                type="submit" 
                class="btn btn-primary btn-lg w-full" 
                [disabled]="contactForm.invalid || isSubmitting">
                <span *ngIf="!isSubmitting">Request Consultation</span>
                <span *ngIf="isSubmitting">Processing Request...</span>
              </button>
            </form>
          </div>

          <!-- Contact Information & Corporate Cards Column -->
          <div class="contact-info-col">
            <div class="card corporate-info-card">
              <h3>Corporate Operating Info</h3>
              
              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Entity Name</span>
                  <span class="c-val">SONA – Skywave Logistic Service</span>
                  <span class="c-val-ar" dir="rtl">{{ config.config.nameAr }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Commercial Registration</span>
                  <span class="c-val-highlight">CR: {{ config.config.commercialRegistration }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Coverage & Location</span>
                  <span class="c-val">{{ config.config.operatingRegionEn }}</span>
                  <span class="c-sub">{{ config.config.contact.address }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Business Hours</span>
                  <span class="c-val">{{ config.config.contact.businessHours }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Official Email</span>
                  <span class="c-val">{{ config.config.contact.email }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <span class="c-label">Phone & WhatsApp Placeholders</span>
                  <span class="c-val">Phone: {{ config.config.contact.phone }}</span>
                  <span class="c-val">WhatsApp: {{ config.config.contact.whatsapp }}</span>
                </div>
              </div>
            </div>

            <!-- Vector Map UI Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">Headquarters Locator</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M32 6C20 6 10 16 10 28C10 44 32 58 32 58C32 58 54 44 54 28C54 16 44 6 32 6Z" stroke="currentColor"/>
                <circle cx="32" cy="28" r="8" fill="#70D44B"/>
              </svg>
              <div class="ui-placeholder-title">Riyadh, Saudi Arabia</div>
              <div class="ui-placeholder-sub">Central Commercial Operations Hub</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header-section {
      background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
      color: #FFFFFF;
      padding: 4rem 0;
    }
    .page-header-section h1 { color: #FFFFFF; margin: 0.75rem 0 0.5rem 0; }
    .page-lead { color: var(--color-light-blue); font-size: 1.15rem; max-width: 720px; }

    .bg-white { background: var(--color-surface); }
    .contact-grid { gap: 3.5rem; }
    
    .form-container h2 { font-size: 1.6rem; margin-bottom: 0.25rem; }
    .form-sub { font-size: 0.95rem; color: var(--color-text-muted); margin-bottom: 1.5rem; }

    .alert {
      padding: 1rem 1.25rem;
      border-radius: var(--radius-md);
      margin-bottom: 1.5rem;
      font-size: 0.9rem;
    }
    .alert-success {
      background: #E8F8E5;
      border: 1px solid #70D44B;
      color: #1E5C0D;
    }
    .alert-info {
      background: var(--color-sky-tint);
      border: 1px solid var(--color-light-blue);
      color: var(--color-primary-dark);
    }
    .mb-4 { margin-bottom: 1.5rem; }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .form-group label {
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--color-primary-dark);
    }
    .req { color: #DC2626; }
    .form-control {
      width: 100%;
      padding: 0.75rem 1rem;
      font-family: var(--font-body);
      font-size: 0.95rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-bg);
      transition: all var(--transition-fast);
    }
    .form-control:focus {
      background: #FFFFFF;
      border-color: var(--color-primary);
      outline: none;
      box-shadow: 0 0 0 3px rgba(36, 87, 125, 0.15);
    }
    .field-error {
      color: #DC2626;
      font-size: 0.8125rem;
      margin-top: 2px;
    }
    .w-full { width: 100%; }

    .corporate-info-card {
      border-top: 4px solid var(--color-accent);
    }
    .corporate-info-card h3 { font-size: 1.25rem; margin-bottom: 1.25rem; }
    .c-info-item {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.25rem;
      align-items: flex-start;
    }
    .c-icon {
      width: 38px;
      height: 38px;
      border-radius: var(--radius-sm);
      background: var(--color-sky-tint);
      color: var(--color-primary-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .c-label {
      display: block;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-muted);
    }
    .c-val {
      display: block;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--color-primary-dark);
    }
    .c-val-ar {
      display: block;
      font-size: 0.9rem;
      color: var(--color-accent-dark);
      font-family: var(--font-heading);
    }
    .c-val-highlight {
      font-family: var(--font-heading);
      font-weight: 700;
      color: var(--color-accent-dark);
      font-size: 1.05rem;
    }
    .c-sub { display: block; font-size: 0.85rem; color: var(--color-text-muted); }

    @media (max-width: 992px) {
      .contact-grid { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent implements OnInit {
  formData: ConsultationRequest = {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceRequired: '',
    message: ''
  };

  isSubmitting = false;
  submitSuccess = false;
  successMessage = '';

  constructor(
    public config: ConfigService,
    private seoService: SeoService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Contact Skywave Logistics | Logistics Services Saudi Arabia',
      description: 'Request a logistics consultation with SONA – Skywave Logistic Service (CR: 1010285681). Contact our team for fulfillment, customs clearance, and commercial fleet services in Saudi Arabia.',
      urlPath: '/contact',
      keywords: 'contact Skywave Logistics, request logistics consultation, Saudi Arabia logistics contact, CR 1010285681'
    });
  }

  async onSubmit() {
    if (!this.formData.fullName || !this.formData.email || !this.formData.companyName) {
      return;
    }

    this.isSubmitting = true;
    try {
      const response = await this.contactService.submitConsultationRequest(this.formData);
      this.submitSuccess = response.success;
      this.successMessage = response.message;
    } catch (err) {
      console.error(err);
    } finally {
      this.isSubmitting = false;
    }
  }
}
