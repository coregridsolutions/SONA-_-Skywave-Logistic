import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../services/config.service';
import { SeoService } from '../../services/seo.service';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'About Us' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Corporate Overview</span>
        <h1>About Skywave Logistics</h1>
        <p class="page-lead">
          SONA – Skywave Logistic Service (سونا – سكاي ويف للخدمات اللوجستية) is a provider of professional vehicle logistics and transportation solutions in Saudi Arabia.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 about-main-grid">
          <div class="about-content">
            <h2>Reliable Logistics Infrastructure in Saudi Arabia</h2>
            <p>
              Operating under Commercial Registration No. {{ config.config.commercialRegistration }}, Skywave Logistics provides modern corporate transport, staff logistics, commercial vehicle deployment, and specialized supply chain support across the Kingdom.
            </p>
            <p>
              Our operations are built around operational efficiency, advanced technology integration, and regulatory compliance. From warehouse fulfillment supported by a Warehouse Management System (WMS) to CITC-approved customs clearance processing, we enable commercial clients to scale their operations with confidence.
            </p>

            <div class="positioning-box">
              <div class="p-quote">"{{ config.config.sloganEn }}"</div>
              <div class="p-sub">{{ config.config.supportingStatementEn }}</div>
            </div>

            <h3 class="mt-4">Our Operational Scope</h3>
            <ul class="scope-list">
              <li><strong>Staff Transportation & Vehicle Deployment:</strong> Professional vehicle logistics solutions for corporate fleets and workforce transit.</li>
              <li><strong>Warehouse Fulfillment:</strong> End-to-end inventory receiving, storage, picking, packing, and last-mile dispatch backed by WMS control.</li>
              <li><strong>Customs Clearance:</strong> CITC-approved clearance services for commercial and individual shipments.</li>
              <li><strong>B2B Logistics:</strong> Time-sensitive business supply transit, document transport, and scheduled commercial freight.</li>
            </ul>
          </div>

          <div class="about-sidebar">
            <div class="card cr-detail-card">
              <h3>Verified Company Details</h3>
              <div class="detail-row">
                <span class="d-label">Company Name:</span>
                <span class="d-val">SONA – Skywave Logistic Service</span>
              </div>
              <div class="detail-row">
                <span class="d-label">Arabic Name:</span>
                <span class="d-val" dir="rtl">{{ config.config.nameAr }}</span>
              </div>
              <div class="detail-row">
                <span class="d-label">Commercial Registration:</span>
                <span class="d-val">{{ config.config.commercialRegistration }}</span>
              </div>
              <div class="detail-row">
                <span class="d-label">Geographic Coverage:</span>
                <span class="d-val">Operating Across Saudi Arabia</span>
              </div>
              <div class="detail-row">
                <span class="d-label">Customs Authorization:</span>
                <span class="d-val">CITC-Approved Customs Company</span>
              </div>
            </div>

            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">Corporate Governance</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M32 4L6 16V28C6 44 32 58 32 58C32 58 58 44 58 28V16L32 4Z" stroke="currentColor"/>
                <path d="M22 30L28 36L42 22" stroke="#70D44B"/>
              </svg>
              <div class="ui-placeholder-title">Operational Excellence</div>
              <div class="ui-placeholder-sub">Managed Transport & Compliance</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4 Trust Pillars -->
    <section class="section bg-light">
      <div class="container">
        <div class="section-header">
          <span class="badge badge-primary">Operating Philosophy</span>
          <h2>The Four Pillars of Skywave Logistics</h2>
          <p>Our commitment to precision, professionalism, and customer growth.</p>
        </div>

        <div class="grid-4">
          <div class="card pillar-full-card">
            <h4>Excellence</h4>
            <p>Delivering quality with precision in every transport move and logistics operation.</p>
          </div>
          <div class="card pillar-full-card">
            <h4>Professionalism</h4>
            <p>Reliable service driven by trained drivers, expert dispatchers, and corporate ethics.</p>
          </div>
          <div class="card pillar-full-card">
            <h4>Service Level</h4>
            <p>Consistent performance, measurable operational visibility, and dependable delivery schedules.</p>
          </div>
          <div class="card pillar-full-card">
            <h4>Your Growth</h4>
            <p>Flexible logistics solutions designed to scale alongside your business expansion in Saudi Arabia.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section section-dark">
      <div class="container text-center">
        <h2>Partner with a Reliable Saudi Logistics Provider</h2>
        <p class="cta-sub">Let our logistics team assist you with customized fleet deployment, fulfillment, or customs clearance.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Discuss Your Logistics Requirements</a>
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
    .about-main-grid { gap: 3.5rem; }
    .positioning-box {
      background: var(--color-sky-tint);
      border-left: 4px solid var(--color-accent);
      padding: 1.5rem;
      border-radius: var(--radius-md);
      margin: 2rem 0;
    }
    .p-quote {
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 1.25rem;
      color: var(--color-primary-dark);
    }
    .p-sub {
      color: var(--color-text-muted);
      font-size: 0.95rem;
      margin-top: 0.25rem;
    }

    .mt-4 { margin-top: 2rem; }
    .scope-list {
      list-style: none;
      margin-top: 1rem;
    }
    .scope-list li {
      margin-bottom: 1rem;
      padding-left: 1.5rem;
      position: relative;
    }
    .scope-list li::before {
      content: '■';
      color: var(--color-accent-dark);
      position: absolute;
      left: 0;
      top: 0;
    }

    .cr-detail-card {
      border-top: 4px solid var(--color-primary);
    }
    .cr-detail-card h3 { margin-bottom: 1.25rem; font-size: 1.2rem; }
    .detail-row {
      display: flex;
      flex-direction: column;
      padding: 0.6rem 0;
      border-bottom: 1px solid var(--color-border);
      font-size: 0.875rem;
    }
    .detail-row:last-child { border-bottom: none; }
    .d-label { color: var(--color-text-muted); font-size: 0.78125rem; text-transform: uppercase; }
    .d-val { font-weight: 700; color: var(--color-primary-dark); margin-top: 2px; }

    .pillar-full-card h4 {
      color: var(--color-primary-dark);
      font-size: 1.15rem;
      margin-bottom: 0.5rem;
      position: relative;
      padding-bottom: 0.35rem;
    }
    .pillar-full-card h4::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 24px;
      height: 2px;
      background: var(--color-accent);
    }
  `]
})
export class AboutComponent implements OnInit {
  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'About Skywave Logistics | Saudi Arabia Logistics Company',
      description: 'Learn about SONA – Skywave Logistic Service (CR: 1010285681). Providing vehicle logistics, warehouse fulfillment, CITC customs clearance, and business transportation across Saudi Arabia.',
      urlPath: '/about',
      keywords: 'about Skywave Logistics, Saudi Arabia logistics company, CR 1010285681, vehicle logistics Saudi Arabia'
    });
  }
}
