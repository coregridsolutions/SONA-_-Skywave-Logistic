import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../../services/config.service';
import { SeoService } from '../../../services/seo.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-ecommerce',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services', url: '/services' },
      { label: 'E-Commerce Logistics' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Supply Chain Infrastructure</span>
        <h1>Logistics Built Around Your E-Commerce Operations</h1>
        <p class="page-lead">
          Connect online retail stores to Skywave's scalable warehousing, inventory visibility, order fulfillment, and reliable last-mile delivery network across Saudi Arabia.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main">
            <h2>Scalable Logistics Infrastructure for Online Merchants</h2>
            <p>
              E-commerce growth relies on fast, reliable, and error-free fulfillment. Skywave Logistics provides specialized supply chain infrastructure tailored for online brands, marketplace sellers, and digital merchants operating in Saudi Arabia.
            </p>
            <p>
              Our e-commerce logistics services integrate warehouse storage, real-time inventory management, automated order pick-and-pack, and structured last-mile dispatch into a unified operational workflow.
            </p>

            <h3 class="mt-4">The E-Commerce Supply Chain Flow</h3>
            <div class="ecom-flow-grid mt-3">
              <div class="ecom-step-box">
                <div class="ecom-num">Step 1</div>
                <h4>Warehouse Inbound</h4>
                <p>Receiving stock from manufacturers or importers and logging into WMS inventory.</p>
              </div>

              <div class="ecom-step-box">
                <div class="ecom-num">Step 2</div>
                <h4>Inventory Sync</h4>
                <p>Real-time inventory visibility and automated stock allocation per order.</p>
              </div>

              <div class="ecom-step-box">
                <div class="ecom-num">Step 3</div>
                <h4>Order Processing</h4>
                <p>Digital pick lists generated immediately upon customer order placement.</p>
              </div>

              <div class="ecom-step-box">
                <div class="ecom-num">Step 4</div>
                <h4>Pick & Pack</h4>
                <p>Quality check, barcode scanning, and secure packaging ready for courier pickup.</p>
              </div>

              <div class="ecom-step-box">
                <div class="ecom-num">Step 5</div>
                <h4>Last-Mile Delivery</h4>
                <p>Dispatch to destination with tracking visibility for both merchant and customer.</p>
              </div>
            </div>
          </div>

          <div class="detail-sidebar">
            <div class="card sidebar-cta-card">
              <h3>Scale Your E-Commerce Store</h3>
              <p>Position your logistics infrastructure for rapid order fulfillment across Saudi Arabia.</p>
              <a routerLink="/contact" class="btn btn-primary w-full">Talk to Our Logistics Team</a>
            </div>

            <!-- UI Vector Placeholder Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">E-Commerce Supply Chain UI</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="20" cy="20" r="10" stroke="#70D44B"/>
                <circle cx="44" cy="20" r="10" stroke="#A9D1EA"/>
                <circle cx="32" cy="44" r="12" stroke="currentColor"/>
                <path d="M20 20L32 44L44 20" stroke="currentColor" stroke-dasharray="2 2"/>
              </svg>
              <div class="ui-placeholder-title">Automated Order Visibility</div>
              <div class="ui-placeholder-sub">Warehouse to Door Dispatch</div>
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
          <h2>E-Commerce Logistics FAQ</h2>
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
        <h2>Power Your Online Sales with Reliable Fulfillment</h2>
        <p class="cta-sub">Our e-commerce specialists are ready to discuss your order processing setup.</p>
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

    .ecom-flow-grid {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .ecom-step-box {
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      position: relative;
    }
    .ecom-num {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--color-accent-dark);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.25rem;
    }
    .ecom-step-box h4 { font-size: 1.1rem; margin-bottom: 0.25rem; }
    .ecom-step-box p { font-size: 0.9rem; margin-bottom: 0; }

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
export class EcommerceComponent implements OnInit {
  faqs = [
    {
      q: 'What does e-commerce logistics include?',
      a: 'Our e-commerce logistics covers inventory receiving, WMS storage logging, pick-and-pack order fulfillment, order status visibility, and last-mile courier dispatch.',
      open: true
    },
    {
      q: 'Do you provide last-mile delivery for online orders?',
      a: 'Yes, Skywave Logistics coordinates last-mile delivery to ensure end-to-end order execution for online merchants.',
      open: false
    }
  ];

  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'E-Commerce Logistics Solutions in Saudi Arabia | Skywave Logistics',
      description: 'E-commerce logistics infrastructure in Saudi Arabia providing warehouse storage, inventory control, pick-and-pack fulfillment, and last-mile delivery.',
      urlPath: '/services/ecommerce-logistics',
      keywords: 'e-commerce logistics Saudi Arabia, e-commerce fulfillment Saudi Arabia, online order dispatch, last mile delivery Saudi Arabia'
    });
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
