import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfigService } from '../../services/config.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="grid-4 footer-grid">
          <!-- Col 1: Brand Info -->
          <div class="footer-col brand-col">
            <div class="footer-logo mb-2">
              <img src="/Sona Skywave company logo.png" alt="SONA Skywave Logistic Service" class="footer-logo-img mb-1">
              <div class="arabic-name" dir="rtl">{{ config.config.nameAr }}</div>
            </div>
            <p class="brand-desc">
              Professional vehicle logistics, warehouse fulfillment, CITC-approved customs clearance, and business transportation solutions across Saudi Arabia.
            </p>
            <div class="cr-box">
              <span class="cr-label">Commercial Registration:</span>
              <span class="cr-value">{{ config.config.commercialRegistration }}</span>
            </div>
            <div class="tagline">"{{ config.config.sloganEn }}"</div>
          </div>

          <!-- Col 2: Section Navigation -->
          <div class="footer-col">
            <h4 class="footer-title">Navigation</h4>
            <ul class="footer-links">
              <li><a href="/" (click)="scrollToSection($event, 'home')">Home</a></li>
              <li><a href="/about" (click)="scrollToSection($event, 'about')">About Skywave</a></li>
              <li><a href="/services" (click)="scrollToSection($event, 'services')">Logistics Services</a></li>
              <li><a href="/why-skywave" (click)="scrollToSection($event, 'why-skywave')">Why Skywave</a></li>
              <li><a href="/location" (click)="scrollToSection($event, 'location')">Saudi Arabia Hubs</a></li>
              <li><a href="/faq" (click)="scrollToSection($event, 'faq')">FAQ</a></li>
              <li><a href="/contact" (click)="scrollToSection($event, 'contact')">Contact Us</a></li>
            </ul>
          </div>

          <!-- Col 3: Services Catalog Anchors -->
          <div class="footer-col">
            <h4 class="footer-title">Core Services</h4>
            <ul class="footer-links">
              <li><a href="/fulfillment" (click)="scrollToSection($event, 'fulfillment')">Fulfillment & WMS</a></li>
              <li><a href="/customs-clearance" (click)="scrollToSection($event, 'customs-clearance')">Customs Clearance</a></li>
              <li><a href="/ecommerce" (click)="scrollToSection($event, 'ecommerce')">E-Commerce Logistics</a></li>
              <li><a href="/b2b" (click)="scrollToSection($event, 'b2b')">B2B Business Delivery</a></li>
              <li><a href="/same-day-delivery" (click)="scrollToSection($event, 'same-day-delivery')">Same-Day Delivery</a></li>
            </ul>
          </div>

          <!-- Col 4: Verified Operating Info -->
          <div class="footer-col contact-col">
            <h4 class="footer-title">Head Office & Hubs</h4>
            <ul class="contact-info">
              <li>
                <span class="info-label">Head Office:</span>
                <span class="info-val">Riyadh, Malaz District</span>
              </li>
              <li>
                <span class="info-label">Major Hubs:</span>
                <span class="info-val">Dammam, Jeddah</span>
              </li>
              <li>
                <span class="info-label">Email:</span>
                <span class="info-val">{{ config.config.contact.email }}</span>
              </li>
              <li>
                <span class="info-label">WhatsApp / Phone:</span>
                <span class="info-val">{{ config.config.contact.whatsapp }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <div class="copyright">
            &copy; {{ currentYear }} SONA – Skywave Logistic Service. All rights reserved. Commercial Registration No. {{ config.config.commercialRegistration }}.
          </div>
          <div class="legal-links">
            <button (click)="openModal('privacy')" class="legal-btn">Privacy Policy</button>
            <span class="sep">&bull;</span>
            <button (click)="openModal('terms')" class="legal-btn">Terms of Service</button>
          </div>
        </div>
      </div>

      <!-- Legal Modal -->
      <div class="modal-backdrop" *ngIf="activeModal" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service' }}</h3>
            <button class="modal-close" (click)="closeModal()">&times;</button>
          </div>
          <div class="modal-body">
            <p *ngIf="activeModal === 'privacy'">
              SONA – Skywave Logistic Service (Commercial Registration: 1010285681) values client confidentiality and data security. All information collected through consultation requests is used strictly for operational logistics planning and business communication across Saudi Arabia.
            </p>
            <p *ngIf="activeModal === 'terms'">
              All services provided by Skywave Logistics are subject to applicable Saudi commercial and transportation regulations. Specific fulfillment SLAs, customs clearance timelines, and B2B contract terms are established through formal corporate service agreements.
            </p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary btn-sm" (click)="closeModal()">Close</button>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background: var(--color-primary-dark);
      color: #FFFFFF;
      margin-top: auto;
      border-top: 4px solid var(--color-accent);
    }
    .footer-main {
      padding: 4.5rem 0 3.5rem 0;
    }
    .footer-col {
      display: flex;
      flex-direction: column;
    }

    .footer-logo-img {
      height: 44px;
      width: auto;
      max-width: 220px;
      object-fit: contain;
      display: block;
      background: #FFFFFF;
      padding: 6px 12px;
      border-radius: var(--radius-sm);
      box-shadow: var(--shadow-sm);
    }
    .footer-logo {
      display: flex;
      flex-direction: column;
      margin-bottom: 1rem;
    }
    .brand-title {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.2rem;
      color: #FFFFFF;
      letter-spacing: 0.03em;
    }
    .arabic-name {
      font-family: var(--font-heading);
      color: var(--color-accent);
      font-size: 0.95rem;
      margin-top: 4px;
    }
    .brand-desc {
      color: var(--color-light-blue);
      font-size: 0.9rem;
      margin-bottom: 1.25rem;
      line-height: 1.6;
    }
    .cr-box {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(169, 209, 234, 0.2);
      padding: 0.6rem 0.85rem;
      border-radius: var(--radius-sm);
      display: flex;
      flex-direction: column;
      font-size: 0.8125rem;
      margin-bottom: 0.75rem;
    }
    .cr-label { color: var(--color-light-blue); }
    .cr-value { color: var(--color-accent); font-weight: 700; font-family: var(--font-heading); }
    .tagline {
      font-style: italic;
      color: var(--color-light-blue);
      font-size: 0.875rem;
    }

    .footer-title {
      color: #FFFFFF;
      font-size: 1.1rem;
      margin-bottom: 1.25rem;
      position: relative;
      padding-bottom: 0.5rem;
    }
    .footer-title::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 32px;
      height: 2px;
      background: var(--color-accent);
    }

    .footer-links { list-style: none; }
    .footer-links li { margin-bottom: 0.6rem; }
    .footer-links a {
      color: var(--color-light-blue);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color var(--transition-fast);
    }
    .footer-links a:hover { color: var(--color-accent); }

    .contact-info {
      list-style: none;
      font-size: 0.875rem;
    }
    .contact-info li {
      margin-bottom: 0.75rem;
      display: flex;
      flex-direction: column;
    }
    .info-label {
      color: var(--color-light-blue);
      font-size: 0.78125rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .info-val { color: #FFFFFF; font-weight: 500; }

    .footer-bottom {
      background: rgba(0, 0, 0, 0.25);
      padding: 1.25rem 0;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.8125rem;
    }
    .footer-bottom-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .copyright { color: var(--color-light-blue); }
    .legal-links {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .legal-btn {
      background: transparent;
      border: none;
      color: var(--color-light-blue);
      cursor: pointer;
      font-size: 0.8125rem;
    }
    .legal-btn:hover { color: var(--color-accent); }
    .sep { color: rgba(255, 255, 255, 0.2); }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(16, 42, 58, 0.75);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .modal-content {
      background: var(--color-surface);
      color: var(--color-text-main);
      border-radius: var(--radius-lg);
      max-width: 550px;
      width: 100%;
      box-shadow: var(--shadow-xl);
      overflow: hidden;
    }
    .modal-header {
      background: var(--color-primary-dark);
      color: #FFFFFF;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .modal-header h3 { color: #FFFFFF; font-size: 1.2rem; }
    .modal-close {
      background: transparent;
      border: none;
      color: #FFFFFF;
      font-size: 1.5rem;
      cursor: pointer;
    }
    .modal-body {
      padding: 1.5rem;
      font-size: 0.95rem;
      line-height: 1.6;
    }
    .modal-footer {
      padding: 1rem 1.5rem;
      background: var(--color-bg);
      text-align: right;
    }

    @media (max-width: 992px) {
      .footer-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
      .brand-col { grid-column: 1 / -1; }
    }

    @media (max-width: 768px) {
      .footer-main { padding: 2.5rem 1rem 2rem 1rem; }
      .footer-grid { grid-template-columns: 1fr 1fr; gap: 1.75rem 1.25rem; }
      .brand-col { grid-column: 1 / -1; text-align: left; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.08); }
      .footer-logo-img { height: 48px; max-width: 200px; }
      .footer-bottom-inner { flex-direction: column; text-align: center; gap: 0.5rem; }
      .footer-legal { flex-wrap: wrap; justify-content: center; }
      .footer-bottom { padding: 1rem; }
      .footer-col { padding: 0 0.25rem; }
    }

    @media (max-width: 480px) {
      .footer-main { padding: 2rem 1rem 1.5rem 1rem; }
      .footer-grid { grid-template-columns: 1fr; gap: 1.5rem; }
      .footer-title { font-size: 0.95rem; }
      .footer-logo-img { height: 44px; }
      .footer-col { padding: 0; }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  activeModal: 'privacy' | 'terms' | null = null;

  constructor(public config: ConfigService) {}

  openModal(type: 'privacy' | 'terms') {
    this.activeModal = type;
  }

  closeModal() {
    this.activeModal = null;
  }

  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();

    if (sectionId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      history.pushState(null, '', '/');
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const isMobile = window.innerWidth <= 768;
      const headerOffset = isMobile ? 95 : 115;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Update URL cleanly without '#'
      history.pushState(null, '', `/${sectionId}`);
    }
  }
}
