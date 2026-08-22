import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../../services/config.service';
import { SeoService } from '../../../services/seo.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-customs',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services', url: '/services' },
      { label: 'Customs Clearance' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Regulatory Compliance</span>
        <h1>Customs Clearance Services in Saudi Arabia</h1>
        <p class="page-lead">
          CITC-approved customs clearance and regulatory advisory for commercial and individual shipments across Saudi ports and borders.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main">
            <div class="badge badge-accent mb-3">CITC-Approved Clearance Company</div>
            <h2>Professional Customs Clearance & Advisory</h2>
            <p>
              Navigating customs entry requirements and regulatory compliance is vital for smooth commercial supply chains. SONA – Skywave Logistic Service is a CITC-approved customs clearance company providing structured clearance services across Saudi Arabia.
            </p>
            <p>
              We assist commercial importers, distributors, and individuals with complete customs documentation, VAT and customs-duty processing, compliance advisory, and standardized operating procedure (SOP) development.
            </p>

            <div class="notice-callout">
              <strong>Low-Value Clearance Statement:</strong>
              <p class="mb-0">
                Low-value shipments are stated by the company to be cleared within four hours, subject to applicable regulatory documentation, port conditions, and customs authority clearance requirements.
              </p>
            </div>

            <h3 class="mt-4">Customs Clearance Offerings</h3>
            <div class="grid-2 feature-cards-sub mt-3">
              <div class="card sub-card">
                <h4>Commercial Customs Clearance</h4>
                <p>Full tariff classification, commercial invoice processing, and clearance for enterprise cargo shipments.</p>
              </div>

              <div class="card sub-card">
                <h4>Individual Customs Clearance</h4>
                <p>Compliant customs declaration and clearance handling for individual cross-border orders.</p>
              </div>

              <div class="card sub-card">
                <h4>VAT & Customs-Duty Processing</h4>
                <p>Calculation, documentation, and duty processing in alignment with Saudi ZATCA standards.</p>
              </div>

              <div class="card sub-card">
                <h4>SOP & Compliance Advisory</h4>
                <p>Development of customs declaration SOPs to ensure shipment compliance and minimize border delays.</p>
              </div>
            </div>
          </div>

          <div class="detail-sidebar">
            <div class="card sidebar-cta-card">
              <h3>Consult Our Customs Team</h3>
              <p>Ensure your shipments comply with Saudi customs regulations before arrival at port.</p>
              <a routerLink="/contact" class="btn btn-primary w-full">Request Customs Advisory</a>
            </div>

            <!-- UI Placeholder Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">Customs Compliance</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="12" y="10" width="40" height="44" rx="4" stroke="currentColor"/>
                <path d="M20 20H44" stroke="#A9D1EA"/>
                <path d="M20 28H44" stroke="#A9D1EA"/>
                <path d="M20 36H36" stroke="#A9D1EA"/>
                <circle cx="42" cy="42" r="10" fill="#174765" stroke="#70D44B"/>
                <path d="M38 42L41 45L46 39" stroke="#70D44B"/>
              </svg>
              <div class="ui-placeholder-title">CITC Authorized Clearance</div>
              <div class="ui-placeholder-sub">Saudi Port & Cargo Documentation</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="section bg-light">
      <div class="container">
        <div class="section-header">
          <span class="badge badge-primary">Frequently Asked Questions</span>
          <h2>Customs Clearance FAQ</h2>
        </div>

        <div class="faq-list">
          <div class="faq-card" *ngFor="let item of faqs; let i = index">
            <button class="faq-question" (click)="toggleFaq(i)" [attr.aria-expanded]="item.open">
              <span>{{ item.q }}</span>
              <span class="faq-icon">{{ item.open ? '&minus;' : '+' }}</span>
            </button>
            <div class="faq-answer" *ngIf="item.open">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Banner -->
    <section class="section section-dark text-center">
      <div class="container">
        <h2>Streamline Your Saudi Customs Processing</h2>
        <p class="cta-sub">Speak with our customs advisory team for commercial tariff guidance and compliance support.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Contact Customs Team</a>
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
    .detail-grid { gap: 3.5rem; }
    .mt-3 { margin-top: 1rem; }
    .mt-4 { margin-top: 2rem; }
    .mb-3 { margin-bottom: 1rem; }
    .mb-0 { margin-bottom: 0; }

    .notice-callout {
      background: var(--color-sky-tint);
      border-left: 4px solid var(--color-primary);
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-md);
      margin: 1.5rem 0;
      font-size: 0.95rem;
    }
    .notice-callout strong {
      color: var(--color-primary-dark);
      display: block;
      margin-bottom: 0.35rem;
    }

    .sub-card h4 { font-size: 1.1rem; margin-bottom: 0.35rem; }
    .sub-card p { font-size: 0.9rem; }

    .sidebar-cta-card {
      background: var(--color-sky-tint);
      border: 1px solid var(--color-light-blue);
    }
    .sidebar-cta-card h3 { margin-bottom: 0.75rem; }
    .sidebar-cta-card p { margin-bottom: 1.25rem; font-size: 0.95rem; }
    .w-full { width: 100%; }

    .bg-light { background: var(--color-bg); }
    .faq-list {
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .faq-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }
    .faq-question {
      width: 100%;
      padding: 1.25rem 1.5rem;
      background: transparent;
      border: none;
      text-align: left;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 1.05rem;
      color: var(--color-primary-dark);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .faq-icon { font-size: 1.25rem; color: var(--color-accent-dark); font-weight: bold; }
    .faq-answer {
      padding: 0 1.5rem 1.25rem 1.5rem;
      font-size: 0.95rem;
      color: var(--color-text-muted);
      line-height: 1.6;
    }

    @media (max-width: 992px) {
      .detail-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CustomsComponent implements OnInit {
  faqs = [
    {
      q: 'What customs clearance services do you provide?',
      a: 'Skywave Logistics provides commercial customs clearance, individual clearance, VAT & duty processing, regulatory compliance advisory, and declaration SOP development.',
      open: true
    },
    {
      q: 'Do you support both commercial and individual clearance?',
      a: 'Yes, we handle clearance documentation and regulatory filing for both commercial enterprise shipments and individual import orders.',
      open: false
    },
    {
      q: 'Is Skywave Logistics an authorized customs clearance company?',
      a: 'Yes, Skywave Logistics is a CITC-approved customs clearance provider operating under Commercial Registration No. 1010285681.',
      open: false
    }
  ];

  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Customs Clearance Services in Saudi Arabia | Skywave Logistics',
      description: 'CITC-approved customs clearance company in Saudi Arabia providing commercial and individual clearance, VAT & duty processing, and regulatory advisory.',
      urlPath: '/services/customs-clearance',
      keywords: 'customs clearance Saudi Arabia, CITC customs clearance, commercial customs clearance, customs duty processing Saudi Arabia',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'name': 'Customs Clearance Services',
        'provider': {
          '@type': 'Organization',
          'name': 'SONA – Skywave Logistic Service'
        },
        'areaServed': 'Saudi Arabia',
        'description': 'CITC-approved customs clearance and regulatory compliance processing in Saudi Arabia.'
      }
    });
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
