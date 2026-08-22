import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../../services/config.service';
import { SeoService } from '../../../services/seo.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-same-day',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services', url: '/services' },
      { label: 'Same-Day Delivery' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Express Business Delivery</span>
        <h1>Same-Day Delivery Services in Saudi Arabia</h1>
        <p class="page-lead">
          Rapid business delivery solutions designed for time-sensitive commercial shipments, critical replacement parts, urgent supplies, and high-priority document transit.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main">
            <h2>Accelerated Local Transport for Urgent Commercial Needs</h2>
            <p>
              When delays are not an option, Skywave Logistics provides responsive same-day delivery services tailored to commercial requirements. Our express dispatch workflow prioritizes critical business shipments across major urban areas in Saudi Arabia.
            </p>
            <p>
              Driven by professional drivers, direct dispatch protocols, and continuous tracking visibility, we ensure urgent orders, business components, contracts, and retail replenishment shipments reach their destinations swiftly.
            </p>

            <h3 class="mt-4">Suitable Express Categories</h3>
            <div class="grid-2 feature-cards-sub mt-3">
              <div class="card sub-card">
                <h4>Critical Business Orders</h4>
                <p>Express fulfillment of urgent customer orders requiring rapid dispatch.</p>
              </div>

              <div class="card sub-card">
                <h4>Confidential Documents</h4>
                <p>Secure transfer of corporate legal contracts, tender files, and official documents.</p>
              </div>

              <div class="card sub-card">
                <h4>Commercial Replenishment</h4>
                <p>Fast stock transfers between central warehouses and retail branches.</p>
              </div>

              <div class="card sub-card">
                <h4>Priority Replacement Parts</h4>
                <p>Express transit for industrial components, automotive parts, and equipment spares.</p>
              </div>
            </div>
          </div>

          <div class="detail-sidebar">
            <div class="card sidebar-cta-card">
              <h3>Need Express Courier Dispatch?</h3>
              <p>Contact our express logistics dispatch desk for urgent same-day shipment scheduling.</p>
              <a routerLink="/contact" class="btn btn-primary w-full">Request Express Dispatch</a>
            </div>

            <!-- UI Vector Placeholder Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">Express Dispatch Vector</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="32" cy="32" r="24" stroke="currentColor"/>
                <polyline points="32 14 32 32 44 38" stroke="#70D44B" stroke-width="3"/>
                <path d="M12 32H4" stroke="#A9D1EA" stroke-width="3"/>
                <path d="M60 32H52" stroke="#A9D1EA" stroke-width="3"/>
              </svg>
              <div class="ui-placeholder-title">Time-Sensitive Business Transit</div>
              <div class="ui-placeholder-sub">Real-Time Dispatch Visibility</div>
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
          <h2>Same-Day Delivery FAQ</h2>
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
        <h2>Schedule Express Same-Day Logistics</h2>
        <p class="cta-sub">Our dispatch desk is ready to organize rapid transportation for your business orders.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Request Consultation</a>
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
export class SameDayComponent implements OnInit {
  faqs = [
    {
      q: 'What types of shipments are suitable for same-day delivery?',
      a: 'Same-day delivery is ideal for critical business orders, urgent office supplies, time-sensitive corporate documents, and priority replacement parts.',
      open: true
    },
    {
      q: 'Do express shipments include real-time tracking?',
      a: 'Yes, all express same-day business shipments include real-time tracking visibility and direct driver coordination.',
      open: false
    }
  ];

  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Same-Day Delivery Services in Saudi Arabia | Skywave Logistics',
      description: 'Express same-day business delivery services in Saudi Arabia. Professional drivers, real-time tracking, urgent document and supply transport.',
      urlPath: '/services/same-day-delivery',
      keywords: 'same day delivery Saudi Arabia, express business delivery, urgent document transit, priority cargo transport'
    });
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
