import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../../services/config.service';
import { SeoService } from '../../services/seo.service';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule, RouterLink, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[
      { label: 'Home', url: '/' },
      { label: 'Industries Served' }
    ]"></app-breadcrumbs>

    <section class="section page-header-section">
      <div class="container">
        <span class="badge badge-accent">B2B Industry Sector Solutions</span>
        <h1>Industries Served Across Saudi Arabia</h1>
        <p class="page-lead">
          Skywave Logistics provides tailored vehicle deployment, warehouse fulfillment, customs advisory, and supply chain solutions across key commercial sectors.
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="grid-3 industries-grid">
          
          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <h3>E-Commerce & Retail</h3>
            <p>Warehouse storage, automated SKU pick-and-pack, and nationwide last-mile dispatch tailored for online and omnichannel merchants.</p>
          </div>

          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <h3>Corporate & Enterprise Operations</h3>
            <p>Dedicated staff transportation, commercial vehicle deployment, and scheduled inter-office document & supplies transport.</p>
          </div>

          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <h3>Automotive & Industrial Parts</h3>
            <p>Rapid dispatch for heavy replacement parts, industrial components, and time-critical maintenance items.</p>
          </div>

          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <h3>Healthcare & Medical Supplies</h3>
            <p>Strict SOP compliance, controlled dispatch, and priority transport for commercial medical supplies and equipment.</p>
          </div>

          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="4" y="4" width="16" height="16" rx="2"/>
                <rect x="9" y="9" width="6" height="6"/>
                <line x1="9" y1="1" x2="9" y2="4"/>
                <line x1="15" y1="1" x2="15" y2="4"/>
              </svg>
            </div>
            <h3>Electronics & High-Value Cargo</h3>
            <p>Secure warehouse handling, barcode tracking, and verified driver transit for high-value tech devices.</p>
          </div>

          <div class="card ind-card">
            <div class="ind-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h3>Import & Trade Businesses</h3>
            <p>CITC-approved customs clearance, tariff advisory, and duty processing at Saudi air and sea ports.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- Bottom Banner -->
    <section class="section section-dark text-center">
      <div class="container">
        <h2>Tailored Logistics Solutions for Your Industry</h2>
        <p class="cta-sub">Our operational team can structure customized service agreements for your sector.</p>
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
    .ind-card {
      transition: all var(--transition-normal);
    }
    .ind-icon {
      width: 52px;
      height: 52px;
      border-radius: var(--radius-md);
      background: var(--color-sky-tint);
      color: var(--color-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.25rem;
    }
    .ind-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; }
    .ind-card p { font-size: 0.95rem; line-height: 1.6; }
  `]
})
export class IndustriesComponent implements OnInit {
  constructor(
    public config: ConfigService,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.seoService.updateSeo({
      title: 'Industries Served | Skywave Logistics Saudi Arabia',
      description: 'B2B logistics solutions tailored for e-commerce, enterprise corporate transport, automotive parts, healthcare supplies, electronics, and import traders in Saudi Arabia.',
      urlPath: '/industries',
      keywords: 'logistics industries Saudi Arabia, retail fulfillment, enterprise vehicle deployment, corporate logistics Saudi Arabia'
    });
  }
}
