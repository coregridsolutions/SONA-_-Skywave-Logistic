import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../services/config.service';
import { SeoService } from '../../services/seo.service';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Services' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">Logistics Solutions</span>
        <h1>Logistics Services in Saudi Arabia</h1>
        <p class="page-lead">
          Explore Skywave Logistics' specialized solutions for warehouse fulfillment, customs clearance, e-commerce supply chain, B2B transportation, and same-day delivery.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="services-list-container">
          
          <!-- Service 1: Fulfillment -->
          <div class="service-item-row">
            <div class="s-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <div class="s-info">
              <h2>Fulfillment Services</h2>
              <p>
                Warehouse-to-delivery fulfillment supported by operational visibility and advanced Warehouse Management System (WMS) capabilities. We handle inventory receiving, secure storage, systematic picking, packing, order status visibility, and last-mile dispatch.
              </p>
              <a routerLink="/services/fulfillment" class="btn btn-outline-dark btn-sm">View Fulfillment Details &rarr;</a>
            </div>
          </div>

          <!-- Service 2: Customs Clearance -->
          <div class="service-item-row">
            <div class="s-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div class="s-info">
              <h2>Customs Clearance Services</h2>
              <p>
                Professional customs clearance and regulatory compliance advisory for commercial and individual shipments. As a CITC-approved customs clearance company, we assist with shipment documentation, VAT & customs-duty processing, and SOP development across Saudi ports.
              </p>
              <a routerLink="/services/customs-clearance" class="btn btn-outline-dark btn-sm">View Customs Clearance &rarr;</a>
            </div>
          </div>

          <!-- Service 3: E-Commerce Logistics -->
          <div class="service-item-row">
            <div class="s-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </div>
            <div class="s-info">
              <h2>E-Commerce Logistics Solutions</h2>
              <p>
                Integrated logistics infrastructure built specifically around online retail operations. Connect your store to our warehouse storage, inventory control, automated order processing, and reliable last-mile delivery.
              </p>
              <a routerLink="/services/ecommerce-logistics" class="btn btn-outline-dark btn-sm">View E-Commerce Logistics &rarr;</a>
            </div>
          </div>

          <!-- Service 4: B2B Logistics -->
          <div class="service-item-row">
            <div class="s-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div class="s-info">
              <h2>B2B Logistics Services</h2>
              <p>
                Business-to-business deliveries tailored for commercial clients. We deploy dedicated fleets and professional drivers for scheduled business supplies, critical document transport, and time-sensitive B2B cargo.
              </p>
              <a routerLink="/services/b2b-logistics" class="btn btn-outline-dark btn-sm">View B2B Logistics &rarr;</a>
            </div>
          </div>

          <!-- Service 5: Same-Day Delivery -->
          <div class="service-item-row">
            <div class="s-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div class="s-info">
              <h2>Same-Day Delivery Services</h2>
              <p>
                Fast delivery solutions designed for urgent business requirements. Move time-sensitive shipments, critical replacement parts, and express corporate orders with real-time tracking visibility.
              </p>
              <a routerLink="/services/same-day-delivery" class="btn btn-outline-dark btn-sm">View Same-Day Delivery &rarr;</a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Bottom Banner -->
    <section class="section section-dark">
      <div class="container text-center">
        <h2>Require a Customized Logistics Package?</h2>
        <p class="cta-sub">Our operational team will discuss your fulfillment volume, customs advisory, or dedicated vehicle needs.</p>
        <a routerLink="/contact" class="btn btn-primary btn-lg">Request a Consultation</a>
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
    .services-list-container {
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
    }
    .service-item-row {
      display: flex;
      gap: 2rem;
      padding: 2rem;
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      transition: all var(--transition-normal);
      align-items: flex-start;
    }
    .service-item-row:hover {
      border-color: var(--color-light-blue);
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
    }
    .s-icon-box {
      width: 64px;
      height: 64px;
      border-radius: var(--radius-md);
      background: var(--color-sky-tint);
      color: var(--color-primary-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .s-info h2 {
      font-size: 1.5rem;
      margin-bottom: 0.75rem;
    }
    .s-info p {
      font-size: 1rem;
      margin-bottom: 1.25rem;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .service-item-row { flex-direction: column; }
    }
  `]
})
export class ServicesComponent implements OnInit {
  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Logistics Services in Saudi Arabia | Skywave Logistics',
      description: 'Discover Skywave Logistics service categories: warehouse fulfillment with WMS, CITC customs clearance, e-commerce logistics, B2B delivery, and same-day delivery services.',
      urlPath: '/services',
      keywords: 'logistics services Saudi Arabia, fulfillment services, customs clearance Saudi Arabia, e-commerce logistics, B2B delivery'
    });
  }
}
