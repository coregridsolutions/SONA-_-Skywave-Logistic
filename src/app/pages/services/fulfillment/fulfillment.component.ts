import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../../services/config.service';
import { SeoService } from '../../../services/seo.service';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-fulfillment',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services', url: '/services' },
      { label: 'Fulfillment Services' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Warehouse & Dispatch</span>
        <h1>Fulfillment Services in Saudi Arabia</h1>
        <p class="page-lead">
          End-to-end warehouse management and dispatch operations supported by an advanced Warehouse Management System (WMS) for maximum operational visibility.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main">
            <h2>WMS-Powered Warehouse Fulfillment Operations</h2>
            <p>
              Skywave Logistics provides commercial fulfillment solutions designed to give businesses total control over inventory receiving, secure storage, systematic picking, packing, and last-mile dispatch.
            </p>
            <p>
              Supported by an advanced Warehouse Management System (WMS), our fulfillment infrastructure provides real-time inventory tracking, order status visibility, and operational performance control. Whether you are an enterprise distributor or a growing e-commerce merchant, our processes ensure order accuracy and fast dispatch execution.
            </p>

            <h3 class="mt-4">Core Fulfillment Features</h3>
            <div class="grid-2 feature-cards-sub mt-3">
              <div class="card sub-card">
                <h4>Inventory Receiving</h4>
                <p>Systematic barcode scanning, quality check, and immediate stock allocation into warehouse racks.</p>
              </div>
              <div class="card sub-card">
                <h4>Secure Storage</h4>
                <p>Climate-controlled and rack-managed storage options tailored for commercial goods and retail stock.</p>
              </div>
              <div class="card sub-card">
                <h4>Picking & Packing</h4>
                <p>Accuracy-verified pick paths and standardized custom packaging for damage-free transit.</p>
              </div>
              <div class="card sub-card">
                <h4>Last-Mile Dispatch</h4>
                <p>Automated carrier routing and dedicated fleet dispatch across Saudi commercial centers.</p>
              </div>
            </div>

            <h3 class="mt-5">The 7-Step Fulfillment Process</h3>
            <div class="process-list mt-3">
              <div class="p-item">
                <div class="p-num">1</div>
                <div><strong>Inbound Receiving:</strong> Goods received, audited, and logged into WMS.</div>
              </div>
              <div class="p-item">
                <div class="p-num">2</div>
                <div><strong>Warehouse Storage:</strong> Placed in designated SKU locations with real-time tracking.</div>
              </div>
              <div class="p-item">
                <div class="p-num">3</div>
                <div><strong>Inventory Control:</strong> Stock levels synchronized and updated automatically.</div>
              </div>
              <div class="p-item">
                <div class="p-num">4</div>
                <div><strong>Order Picking:</strong> SKU picked using digital routing for high order precision.</div>
              </div>
              <div class="p-item">
                <div class="p-num">5</div>
                <div><strong>Inspection & Packing:</strong> Order verified, packed, and labeled for dispatch.</div>
              </div>
              <div class="p-item">
                <div class="p-num">6</div>
                <div><strong>Fleet Dispatch:</strong> Loaded onto Skywave delivery vehicles or regional couriers.</div>
              </div>
              <div class="p-item">
                <div class="p-num">7</div>
                <div><strong>Last-Mile Delivery:</strong> Handed over to recipient with electronic proof of delivery.</div>
              </div>
            </div>
          </div>

          <div class="detail-sidebar">
            <div class="card sidebar-cta-card">
              <h3>Optimize Your Warehouse Operations</h3>
              <p>Discuss your monthly order volume, SKU counts, and storage requirements with our fulfillment specialists.</p>
              <a routerLink="/contact" class="btn btn-primary w-full">Request Fulfillment Consultation</a>
            </div>

            <!-- UI Placeholder Vector Graphic Container -->
            <div class="ui-placeholder-container mt-4">
              <div class="ui-placeholder-badge">WMS Dashboard Vector</div>
              <svg class="ui-placeholder-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="6" y="8" width="52" height="48" rx="4" stroke="currentColor"/>
                <line x1="6" y1="20" x2="58" y2="20" stroke="currentColor"/>
                <rect x="12" y="26" width="16" height="12" fill="#174765" stroke="currentColor"/>
                <rect x="32" y="26" width="20" height="6" fill="#70D44B"/>
                <rect x="32" y="36" width="14" height="6" fill="#A9D1EA"/>
                <path d="M12 46H52" stroke="currentColor" stroke-dasharray="2 2"/>
              </svg>
              <div class="ui-placeholder-title">Real-Time Inventory Tracking</div>
              <div class="ui-placeholder-sub">Operational Control & Visibility</div>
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
          <h2>Fulfillment Services FAQ</h2>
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
        <h2>Ready to Scale Your Fulfillment Infrastructure?</h2>
        <p class="cta-sub">Our logistics managers are available to assist with your warehouse storage and dispatch setup.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Talk to Our Fulfillment Team</a>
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
    .mt-5 { margin-top: 3rem; }

    .sub-card h4 { font-size: 1.1rem; margin-bottom: 0.35rem; }
    .sub-card p { font-size: 0.9rem; }

    .process-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .p-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      padding: 0.85rem 1.25rem;
      border-radius: var(--radius-md);
      font-size: 0.95rem;
    }
    .p-num {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--color-primary);
      color: #FFFFFF;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      flex-shrink: 0;
    }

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
export class FulfillmentComponent implements OnInit {
  faqs = [
    {
      q: 'What does your fulfillment service include?',
      a: 'Skywave Logistics fulfillment includes inventory receiving, quality check, secure warehouse storage, WMS stock logging, order picking, packaging, and last-mile dispatch to recipients across Saudi Arabia.',
      open: true
    },
    {
      q: 'Do you provide inventory management and real-time tracking?',
      a: 'Yes, our fulfillment operations are supported by a Warehouse Management System (WMS) that provides order status visibility, stock level control, and operational performance tracking.',
      open: false
    },
    {
      q: 'Does your fulfillment operation support order tracking for clients?',
      a: 'Yes, client orders receive status visibility from warehouse receipt through final last-mile dispatch.',
      open: false
    }
  ];

  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Fulfillment Services in Saudi Arabia | Skywave Logistics',
      description: 'Warehouse fulfillment services in Saudi Arabia supported by advanced WMS inventory receiving, storage, picking, packing, and last-mile dispatch.',
      urlPath: '/services/fulfillment',
      keywords: 'fulfillment services Saudi Arabia, warehouse fulfillment Saudi Arabia, WMS inventory tracking, warehouse management',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'name': 'Fulfillment Services',
        'provider': {
          '@type': 'Organization',
          'name': 'SONA – Skywave Logistic Service'
        },
        'areaServed': 'Saudi Arabia',
        'description': 'Warehouse fulfillment and inventory dispatch supported by an advanced WMS.'
      }
    });
  }

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
