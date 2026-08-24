import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfigService } from '../../services/config.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header [class.scrolled]="isScrolled" class="site-header">
      <div class="top-bar">
        <div class="container top-bar-container">
          <div class="top-bar-info">
            <span class="cr-badge">CR: {{ config.config.commercialRegistration }}</span>
            <span class="region-badge"><i class="icon-location"></i> {{ config.config.operatingRegionEn }}</span>
          </div>
          <div class="top-bar-lang">
            <span class="arabic-name" dir="rtl">{{ config.config.nameAr }}</span>
          </div>
        </div>
      </div>

      <div class="container nav-container">
        <a href="/" (click)="scrollToSection($event, 'home')" class="brand-logo" aria-label="SONA Skywave Logistics Homepage">
          <img src="/Sona Skywave company logo.png" alt="SONA Skywave Logistic Service" class="site-logo-img">
        </a>

        <!-- Desktop Anchor Navigation -->
        <nav class="desktop-nav" aria-label="Main Single-Page Navigation">
          <ul class="nav-list">
            <li><a href="/" (click)="scrollToSection($event, 'home')">Home</a></li>
            <li><a href="/about" (click)="scrollToSection($event, 'about')">About</a></li>
            <li class="nav-dropdown-item">
              <a href="/services" (click)="scrollToSection($event, 'services')">Services &#x25BC;</a>
              <ul class="dropdown-menu">
                <li><a href="/fulfillment" (click)="scrollToSection($event, 'fulfillment')">Fulfillment Services</a></li>
                <li><a href="/customs-clearance" (click)="scrollToSection($event, 'customs-clearance')">Customs Clearance</a></li>
                <li><a href="/ecommerce" (click)="scrollToSection($event, 'ecommerce')">E-Commerce Logistics</a></li>
                <li><a href="/b2b" (click)="scrollToSection($event, 'b2b')">B2B Logistics</a></li>
                <li><a href="/same-day-delivery" (click)="scrollToSection($event, 'same-day-delivery')">Same-Day Delivery</a></li>
              </ul>
            </li>
            <li><a href="/why-skywave" (click)="scrollToSection($event, 'why-skywave')">Why Skywave</a></li>
            <li><a href="/faq" (click)="scrollToSection($event, 'faq')">FAQ</a></li>
            <li><a href="/contact" (click)="scrollToSection($event, 'contact')">Contact</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <a href="/contact" (click)="scrollToSection($event, 'contact')" class="btn btn-primary btn-sm desktop-cta">Request Consultation</a>
          
          <!-- Mobile Menu Button -->
          <button 
            class="mobile-toggle" 
            (click)="toggleMenu()" 
            [attr.aria-expanded]="menuOpen"
            aria-label="Toggle Navigation Menu">
            <span class="hamburger-bar" [class.open]="menuOpen"></span>
            <span class="hamburger-bar" [class.open]="menuOpen"></span>
            <span class="hamburger-bar" [class.open]="menuOpen"></span>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer Navigation -->
      <div class="mobile-drawer" [class.open]="menuOpen">
        <div class="mobile-drawer-inner">
          <div class="mobile-drawer-header">
            <img src="/Sona Skywave company logo.png" alt="SONA Skywave Logistic Service" class="drawer-logo-img">
            <button class="close-btn" (click)="toggleMenu()" aria-label="Close menu">&times;</button>
          </div>
          <nav class="mobile-nav">
            <ul>
              <li><a href="/" (click)="scrollToSection($event, 'home')">Home</a></li>
              <li><a href="/about" (click)="scrollToSection($event, 'about')">About Us</a></li>
              <li><a href="/services" (click)="scrollToSection($event, 'services')">All Services</a></li>
              <li class="sub-link"><a href="/fulfillment" (click)="scrollToSection($event, 'fulfillment')">Fulfillment Services</a></li>
              <li class="sub-link"><a href="/customs-clearance" (click)="scrollToSection($event, 'customs-clearance')">Customs Clearance</a></li>
              <li class="sub-link"><a href="/ecommerce" (click)="scrollToSection($event, 'ecommerce')">E-Commerce Logistics</a></li>
              <li class="sub-link"><a href="/b2b" (click)="scrollToSection($event, 'b2b')">B2B Logistics</a></li>
              <li class="sub-link"><a href="/same-day-delivery" (click)="scrollToSection($event, 'same-day-delivery')">Same-Day Delivery</a></li>
              <li><a href="/why-skywave" (click)="scrollToSection($event, 'why-skywave')">Why Skywave</a></li>
              <li><a href="/faq" (click)="scrollToSection($event, 'faq')">FAQ</a></li>
              <li><a href="/contact" (click)="scrollToSection($event, 'contact')">Contact</a></li>
            </ul>
          </nav>
          <div class="mobile-drawer-footer">
            <a href="/contact" (click)="scrollToSection($event, 'contact')" class="btn btn-primary w-full">Request Consultation</a>
            <div class="mobile-cr">Commercial Registration: {{ config.config.commercialRegistration }}</div>
          </div>
        </div>
      </div>
      <!-- Overlay backdrop -->
      <div class="drawer-overlay" [class.open]="menuOpen" (click)="toggleMenu()"></div>
    </header>
  `, 
  styles: [`
    :host {
      display: block;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      width: 100%;
      z-index: 10002;
    }

    .site-header {
      width: 100%;
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border);
      transition: box-shadow var(--transition-normal), background var(--transition-normal);
      /* Always visible shadow so it feels anchored */
      box-shadow: 0 2px 10px rgba(16, 42, 58, 0.08);
    }
    .site-header.scrolled {
      box-shadow: 0 4px 20px rgba(16, 42, 58, 0.15);
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }

    .top-bar {
      background: var(--color-primary-dark);
      color: var(--color-light-blue);
      font-size: 0.8125rem;
      padding: 0.35rem 0;
      border-bottom: 2px solid rgba(200, 151, 42, 0.6);
    }
    .top-bar-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .top-bar-info {
      display: flex;
      gap: 1.25rem;
    }
    .cr-badge, .region-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
    .arabic-name {
      font-family: var(--font-heading);
      color: var(--color-accent);
      font-weight: 500;
    }

    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 76px;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }
    .site-logo-img {
      height: 56px;
      width: auto;
      max-width: 220px;
      object-fit: contain;
      object-position: left center;
      display: block;
      transition: transform var(--transition-fast);
    }
    .site-logo-img:hover {
      transform: scale(1.02);
    }
    .brand-text {
      display: flex;
      flex-direction: column;
    }
    .brand-title {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.25rem;
      color: var(--color-primary-dark);
      line-height: 1;
      letter-spacing: 0.02em;
    }
    .brand-sub {
      font-size: 0.6875rem;
      font-weight: 700;
      color: var(--color-primary);
      letter-spacing: 0.1em;
      margin-top: 2px;
    }

    .desktop-nav .nav-list {
      display: flex;
      align-items: center;
      gap: 1.75rem;
      list-style: none;
    }
    .desktop-nav a {
      text-decoration: none;
      color: var(--color-text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 0.95rem;
      padding: 0.5rem 0;
      transition: color var(--transition-fast);
    }
    .desktop-nav a:hover {
      color: var(--color-primary);
    }

    /* Nav Dropdown */
    .nav-dropdown-item {
      position: relative;
    }
    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      list-style: none;
      min-width: 220px;
      padding: 0.5rem 0;
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: all var(--transition-fast);
    }
    .nav-dropdown-item:hover .dropdown-menu {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .dropdown-menu li a {
      display: block;
      padding: 0.5rem 1.25rem;
      font-size: 0.875rem;
      color: var(--color-text-main);
    }
    .dropdown-menu li a:hover {
      background: var(--color-sky-tint);
      color: var(--color-primary-dark);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .mobile-toggle {
      display: none;
      flex-direction: column;
      justify-content: space-between;
      width: 32px;
      height: 22px;
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 0;
      z-index: 1001;
    }
    .hamburger-bar {
      width: 100%;
      height: 3px;
      background: var(--color-primary-dark);
      border-radius: 2px;
      transition: all var(--transition-normal);
    }

    /* Mobile Drawer */
    .mobile-drawer {
      position: fixed;
      top: 0;
      right: -100%;
      width: 85%;
      max-width: 360px;
      height: 100dvh;
      height: 100vh;
      background: var(--color-surface);
      z-index: 10001;
      box-shadow: var(--shadow-xl);
      transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .mobile-drawer.open { right: 0; }

    /* Overlay backdrop */
    .drawer-overlay {
      position: fixed;
      inset: 0;
      background: rgba(10, 30, 45, 0.65);
      backdrop-filter: blur(2px);
      z-index: 10000;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    .drawer-overlay.open {
      opacity: 1;
      visibility: visible;
    }
    .mobile-drawer-inner {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .mobile-drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--color-border);
    }
    .close-btn {
      background: transparent;
      border: none;
      font-size: 2rem;
      color: var(--color-text-muted);
      cursor: pointer;
      line-height: 1;
    }
    .mobile-nav {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem 0;
    }
    .mobile-nav ul { list-style: none; }
    .mobile-nav li { margin-bottom: 0.75rem; }
    .mobile-nav li.sub-link { padding-left: 1rem; }
    .mobile-nav a {
      text-decoration: none;
      color: var(--color-text-main);
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 1.05rem;
      display: block;
    }
    .mobile-nav li.sub-link a {
      font-size: 0.95rem;
      color: var(--color-text-muted);
      font-weight: 500;
    }
    .mobile-drawer-footer {
      padding-top: 1rem;
      border-top: 1px solid var(--color-border);
    }
    .w-full { width: 100%; }
    .mobile-cr {
      font-size: 0.75rem;
      color: var(--color-text-light);
      text-align: center;
      margin-top: 0.75rem;
    }

    @media (max-width: 992px) {
      .desktop-nav { display: none; }
      .mobile-toggle { display: flex; }
      .top-bar-lang { display: none; }
      .top-bar-container {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .top-bar-info {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
      }
      .cr-badge {
        font-weight: 700;
        white-space: nowrap;
      }
      .region-badge {
        font-weight: 500;
        white-space: nowrap;
        text-align: right;
        margin-left: auto;
      }
    }

    .drawer-logo-img {
      height: 40px;
      width: auto;
      max-width: 180px;
      object-fit: contain;
      object-position: left center;
    }

    @media (max-width: 992px) {
      .desktop-cta { display: none; }
    }

    @media (max-width: 768px) {
      :host {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        z-index: 10002 !important;
      }
      .site-header {
        box-shadow: 0 4px 12px rgba(16, 42, 58, 0.15) !important;
        background: #FFFFFF !important;
      }
      .nav-container {
        height: 64px;
        padding: 0 0.25rem;
      }
      .site-logo-img {
        height: 50px;
        width: auto;
        max-width: 190px;
        object-position: left center;
      }
      .top-bar {
        font-size: 0.75rem;
        padding: 0.35rem 0.25rem;
      }
      .top-bar-container {
        padding: 0 0.75rem;
        width: 100%;
      }
      .top-bar-info {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
      }
      .mobile-toggle {
        width: 30px;
        height: 22px;
        flex-shrink: 0;
      }
      .header-actions {
        gap: 0.5rem;
      }
    }

    @media (max-width: 480px) {
      .top-bar {
        font-size: 0.7rem;
        padding: 0.3rem 0;
      }
      .top-bar-container {
        padding: 0 0.6rem;
      }
    }

    @media (max-width: 400px) {
      .site-logo-img {
        height: 44px;
        max-width: 160px;
      }
      .nav-container {
        height: 60px;
      }
      .top-bar {
        font-size: 0.68rem;
      }
      .top-bar-container {
        padding: 0 0.5rem;
      }
    }
  `]
})
export class HeaderComponent {
  isScrolled = false;
  menuOpen = false;

  constructor(public config: ConfigService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    // Lock body scroll when drawer is open
    if (this.menuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }

  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();
    this.menuOpen = false;
    document.body.classList.remove('menu-open');
    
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
