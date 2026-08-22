import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../../services/config.service';
import { SeoService } from '../../../services/seo.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-b2b',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services', url: '/services' },
      { label: 'B2B Logistics' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Commercial Transport</span>
        <h1>B2B Logistics Services in Saudi Arabia</h1>
        <p class="page-lead">
          Dedicated business-to-business delivery solutions, time-sensitive document transport, commercial supplies dispatch, and quality fleet deployment.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main">
            <h2>Dedicated Commercial Transport for Enterprises</h2>
            <p>
              Corporate operations require dependable transportation networks. Skywave Logistics provides specialized B2B logistics services designed for commercial enterprises, manufacturers, distributors, and corporate offices across Saudi Arabia.
            </p>
            <p>
              We deploy trained professional drivers and a quality-managed fleet to handle business-critical shipments, office supplies, industrial components, and time-sensitive documents with real-time tracking visibility.
            </p>

            <h3 class="mt-4">B2B Service Capabilities</h3>
            <div class="grid-2 feature-cards-sub mt-3">
              <div class="card sub-card">
                <h4>Dedicated Fleet Deployment</h4>
                <p>Commercial trucks and transport vehicles allocated specifically to your business schedule.</p>
              </div>

              <div class="card sub-card">
                <h4>Professional Drivers</h4>
                <p>Vetted, trained, and safety-compliant drivers experienced in corporate delivery SOPs.</p>
              </div>

              <div class="card sub-card">
                <h4>Documents & Supplies Transit</h4>
                <p>Secure transfer of confidential business documents, contracts, and internal office inventory.</p>
              </div>

              <div class="card sub-card">
                <h4>Real-Time Tracking</h4>
                <p>Continuous status visibility and dispatch coordination for corporate peace of mind.</p>
              </div>
            </div>
          </div>

          <div class="detail-sidebar">
            <div class="card sidebar-cta-card">
              <h3>Deploy Fleet for Your Business</h3>
              <p>Discuss dedicated vehicles, route scheduling, and commercial transportation terms with our B2B team.</p>
              <a routerLink="/contact" class="btn btn-primary w-full">Request B2B Logistics Quote</a>
            </div>

            <!-- UI Vector Placeholder Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">B2B Vehicle Fleet Vector</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="4" y="28" width="40" height="24" rx="4" stroke="currentColor"/>
                <path d="M44 36H56L60 44V52H44V36Z" stroke="currentColor"/>
                <circle cx="16" cy="52" r="5" stroke="#70D44B"/>
                <circle cx="48" cy="52" r="5" stroke="#70D44B"/>
                <path d="M12 16L32 16" stroke="#A9D1EA" stroke-width="3"/>
                <path d="M16 22L28 22" stroke="#A9D1EA" stroke-width="3"/>
              </svg>
              <div class="ui-placeholder-title">Commercial Vehicle Deployment</div>
              <div class="ui-placeholder-sub">Staff & Freight Transport</div>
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
          <h2>B2B Logistics FAQ</h2>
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
        <h2>Strengthen Your Business Logistics Network</h2>
        <p class="cta-sub">Our B2B logistics team will configure a dedicated fleet and transport schedule for your organization.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Contact B2B Logistics Team</a>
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
export class B2bComponent implements OnInit {
  faqs = [
    {
      q: 'Do you provide business-to-business delivery?',
      a: 'Yes, Skywave Logistics provides dedicated B2B transport solutions for corporate clients, commercial supplies, business documents, and scheduled cargo movement.',
      open: true
    },
    {
      q: 'Do you support time-sensitive business shipments?',
      a: 'Yes, we handle time-sensitive commercial orders with dedicated dispatch coordination and real-time tracking.',
      open: false
    }
  ];

  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'B2B Logistics Services in Saudi Arabia | Skywave Logistics',
      description: 'Dedicated business-to-business logistics services in Saudi Arabia. Professional drivers, commercial fleet deployment, document transit, and supply transport.',
      urlPath: '/services/b2b-logistics',
      keywords: 'B2B delivery Saudi Arabia, business logistics Saudi Arabia, commercial transport, dedicated fleet Saudi Arabia'
    });
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
