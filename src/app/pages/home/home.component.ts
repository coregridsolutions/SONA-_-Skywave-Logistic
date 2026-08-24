import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfigService } from '../../services/config.service';
import { SeoService } from '../../services/seo.service';
import { ContactService, ConsultationRequest } from '../../services/contact.service';
import { SaudiMapComponent } from '../../components/saudi-map/saudi-map.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, SaudiMapComponent],
  template: `
    <!-- SECTION 1: HERO (#home) -->
    <section id="home" class="hero-section">
      <!-- Ambient Luxury Background Glow Orbs -->
      <div class="hero-bg-glow hero-bg-glow-1"></div>
      <div class="hero-bg-glow hero-bg-glow-2"></div>

      <div class="container hero-container">
        <div class="hero-content">
          <div class="badge badge-accent hero-badge animate-fade-in">
            CR: {{ config.config.commercialRegistration }} &bull; {{ config.config.operatingRegionEn }}
          </div>
          <h1 class="animate-fade-up">Reliable Logistics Solutions for Businesses in Saudi Arabia</h1>
          <p class="hero-sub animate-fade-up delay-1">
            Skywave Logistics provides professionally managed logistics and transportation solutions across Saudi Arabia, including fulfillment, customs clearance, e-commerce logistics, B2B delivery and same-day delivery services.
          </p>
          <div class="hero-ctas animate-fade-up delay-2">
            <a href="/contact" (click)="scrollToSection($event, 'contact')" class="btn btn-primary btn-lg">Request a Logistics Consultation</a>
            <a href="/services" (click)="scrollToSection($event, 'services')" class="btn btn-outline btn-lg">Explore Our Services</a>
          </div>
          <div class="hero-pillars-row animate-fade-up delay-3">
            <div class="h-pillar"><span class="h-icon">&check;</span> Quality Managed Fleet</div>
            <div class="h-pillar"><span class="h-icon">&check;</span> Advanced WMS Visibility</div>
            <div class="h-pillar"><span class="h-icon">&check;</span> CITC-Approved Customs</div>
          </div>
        </div>

        <!-- Hero Visual Container with Real Saudi Truck Photography -->
        <div class="hero-visual-box animate-float">
          <div class="hero-photo-container">
            <img 
              src="/skywave-logistics-hero-truck-riyadh.webp" 
              alt="Skywave Logistics commercial truck operating on a highway in Riyadh, Saudi Arabia" 
              class="hero-photo-img" 
              loading="eager"
              fetchpriority="high"
              decoding="async">
            <div class="hero-photo-overlay">
              <div class="hero-photo-tag">
                <span class="hero-pulse-dot"></span>
                SONA SKYWAVE FLEET &bull; RIYADH, SAUDI ARABIA
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: ABOUT SKYWAVE LOGISTICS (#about) -->
    <section id="about" class="section trust-section bg-animated-grid">
      <div class="section-ambient-glow section-ambient-glow-emerald"></div>
      <div class="container">
        <div class="trust-grid">
          <div class="trust-intro reveal-left">
            <span class="badge badge-primary">Corporate Overview</span>
            <h2>About Skywave Logistics</h2>
            <span class="gold-divider"></span>
            <p class="trust-lead">
              SONA – Skywave Logistic Service (سونا – سكاي ويف للخدمات اللوجستية) is a professional logistics provider in Saudi Arabia focused on vehicle logistics, transportation, and business-oriented logistics solutions.
            </p>
            <p>
              Operating under Commercial Registration No. {{ config.config.commercialRegistration }}, Skywave Logistics delivers quality vehicle deployment, staff transportation, warehouse fulfillment, and regulatory customs clearance. We build long-term corporate partnerships driven by operational reliability, safety compliance, and service excellence.
            </p>

            <div class="positioning-box">
              <div class="p-quote">"{{ config.config.sloganEn }}"</div>
              <div class="p-sub">{{ config.config.supportingStatementEn }}</div>
            </div>

            <div class="trust-meta-box">
              <div class="meta-item">
                <span class="meta-lbl">Commercial Registration</span>
                <span class="meta-val">{{ config.config.commercialRegistration }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-lbl">Geographic Scope</span>
                <span class="meta-val">Operating Across Saudi Arabia</span>
              </div>
              <div class="meta-item">
                <span class="meta-lbl">Customs Authorization</span>
                <span class="meta-val">CITC-Approved Customs Company</span>
              </div>
            </div>
          </div>

          <div class="about-sidebar-box reveal-right delay-1">
            <div class="card corporate-highlights-card">
              <h3>Operational Strengths</h3>
              <ul class="strengths-list">
                <li><strong>Quality Fleet:</strong> Commercial trucks and transport vehicles maintained for B2B cargo.</li>
                <li><strong>Experienced Drivers:</strong> Professionally trained, safety-vetted, and SOP-compliant team.</li>
                <li><strong>Systematic Execution:</strong> WMS inventory visibility and organized dispatch protocols.</li>
                <li><strong>Full Compliance:</strong> Strictly operating within Saudi transport & customs regulations.</li>
              </ul>
            </div>
            
            <div class="section-photo-card mt-3">
              <img 
                src="/skywave-logistics-fleet-saudi-arabia.webp" 
                alt="Skywave Logistics commercial fleet of trucks and delivery vans in Saudi Arabia" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">Commercial Fleet & Delivery Vans</div>
            </div>
          </div>
        </div>

        <!-- Interactive Operational Metrics Strip -->
        <div class="metrics-strip reveal delay-2">
          <div class="metric-card">
            <div class="metric-icon">🚚</div>
            <div>
              <div class="metric-val">100%</div>
              <div class="metric-label">Saudi Nationwide Scope</div>
            </div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">🛡️</div>
            <div>
              <div class="metric-val">CITC</div>
              <div class="metric-label">Approved Customs Broker</div>
            </div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">📦</div>
            <div>
              <div class="metric-val">WMS</div>
              <div class="metric-label">Live Inventory Control</div>
            </div>
          </div>
          <div class="metric-card">
            <div class="metric-icon">⚡</div>
            <div>
              <div class="metric-val">24/7</div>
              <div class="metric-label">Express Dispatch Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: SERVICES OVERVIEW GRID (#services) -->
    <section id="services" class="section bg-animated-transit">
      <div class="section-ambient-glow section-ambient-glow-blue"></div>
      <div class="container">
        <div class="section-header reveal">
          <span class="badge badge-primary">Service Offerings</span>
          <h2>Logistics Services in Saudi Arabia</h2>
          <span class="gold-divider"></span>
          <p>Explore our core logistics solutions designed to support modern commercial operations.</p>
        </div>

        <div class="services-banner-card mb-4 reveal-scale">
          <img 
            src="/skywave.webp" 
            alt="Skywave Logistics warehouse loading operations and forklift dispatch in Saudi Arabia" 
            class="services-banner-img" 
            loading="lazy"
            decoding="async">
          <div class="photo-caption-badge">Kingdom-Wide Logistics Operations & Warehouse Dispatch</div>
        </div>

        <div class="grid-3 services-grid">
          <!-- Card 1: Fulfillment -->
          <div class="card service-card reveal delay-1">
            <div class="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <h3>Fulfillment Services</h3>
            <p>Warehouse receiving, secure storage, picking, packing, and last-mile dispatch supported by an advanced WMS.</p>
            <a href="/fulfillment" (click)="scrollToSection($event, 'fulfillment')" class="card-link">Explore Details &rarr;</a>
          </div>

          <!-- Card 2: Customs Clearance -->
          <div class="card service-card reveal delay-2">
            <div class="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h3>Customs Clearance Services</h3>
            <p>CITC-approved customs clearance for commercial and individual shipments across Saudi ports.</p>
            <a href="/customs-clearance" (click)="scrollToSection($event, 'customs-clearance')" class="card-link">Explore Details &rarr;</a>
          </div>

          <!-- Card 3: E-Commerce Logistics -->
          <div class="card service-card reveal delay-3">
            <div class="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </div>
            <h3>E-Commerce Logistics</h3>
            <p>Integrated warehousing, inventory control, and last-mile delivery tailored for online merchants.</p>
            <a href="/ecommerce" (click)="scrollToSection($event, 'ecommerce')" class="card-link">Explore Details &rarr;</a>
          </div>

          <!-- Card 4: B2B Logistics -->
          <div class="card service-card reveal delay-1">
            <div class="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <h3>B2B Logistics Services</h3>
            <p>Dedicated commercial transportation for business supplies, documents, and scheduled freight.</p>
            <a href="/b2b" (click)="scrollToSection($event, 'b2b')" class="card-link">Explore Details &rarr;</a>
          </div>

          <!-- Card 5: Same-Day Delivery -->
          <div class="card service-card reveal delay-2">
            <div class="service-icon-box">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h3>Same-Day Delivery</h3>
            <p>Rapid business delivery solutions for time-sensitive commercial requirements and urgent orders.</p>
            <a href="/same-day-delivery" (click)="scrollToSection($event, 'same-day-delivery')" class="card-link">Explore Details &rarr;</a>
          </div>

          <!-- CTA Card -->
          <div class="card service-cta-card reveal delay-3">
            <h3>Need Custom Fleet or Warehousing?</h3>
            <p>Our logistics managers are available to structure customized commercial agreements.</p>
            <a href="/contact" (click)="scrollToSection($event, 'contact')" class="btn btn-primary btn-sm">Request Consultation &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: FULFILLMENT SERVICES DETAIL (#fulfillment) -->
    <section id="fulfillment" class="section bg-animated-grid border-top">
      <div class="section-ambient-glow section-ambient-glow-gold"></div>
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main reveal-left">
            <span class="badge badge-accent mb-2">Warehouse & Dispatch</span>
            <h2>Fulfillment Services in Saudi Arabia</h2>
            <span class="gold-divider"></span>
            <p>
              Skywave Logistics provides complete warehouse fulfillment operations designed to give commercial clients complete operational visibility and inventory control.
            </p>
            <p>
              Supported by an advanced Warehouse Management System (WMS), our fulfillment infrastructure manages inventory receiving, secure storage, systematic picking, packing, order status visibility, and last-mile dispatch across Saudi Arabia.
            </p>

            <h3 class="mt-4">WMS-Supported Fulfillment Cycle</h3>
            <div class="process-grid mt-3">
              <div class="process-step">
                <div class="step-number">1</div>
                <div class="step-title">Receiving</div>
              </div>
              <div class="process-step">
                <div class="step-number">2</div>
                <div class="step-title">Storage</div>
              </div>
              <div class="process-step">
                <div class="step-number">3</div>
                <div class="step-title">Picking</div>
              </div>
              <div class="process-step">
                <div class="step-number">4</div>
                <div class="step-title">Packing</div>
              </div>
              <div class="process-step">
                <div class="step-number">5</div>
                <div class="step-title">Dispatch</div>
              </div>
              <div class="process-step">
                <div class="step-number">6</div>
                <div class="step-title">Last-Mile</div>
              </div>
            </div>
          </div>

          <div class="detail-sidebar reveal-right delay-1">
            <div class="card sidebar-box mb-3">
              <h4>Fulfillment Capabilities</h4>
              <ul class="check-list">
                <li>Inventory receiving and quality check</li>
                <li>Secure warehouse rack storage</li>
                <li>Systematic pick-and-pack fulfillment</li>
                <li>Real-time inventory tracking via WMS</li>
                <li>Order status visibility & dispatch control</li>
              </ul>
            </div>
            <div class="section-photo-card mb-3">
              <img 
                src="/skywave-fulfillment-warehouse.webp" 
                alt="Skywave Logistics warehouse fulfillment and inventory packing operations in Saudi Arabia" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">Warehouse Receiving & Packing</div>
            </div>
            <div class="section-photo-card">
              <img 
                src="/skywave-wms-warehouse-management.webp" 
                alt="Skywave Logistics WMS barcode scanning and warehouse management system" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">WMS Barcode Scan & Inventory Control</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: CUSTOMS CLEARANCE DETAIL (#customs-clearance) -->
    <section id="customs-clearance" class="section bg-animated-dots border-top">
      <div class="section-ambient-glow section-ambient-glow-emerald"></div>
      <div class="container">
        <div class="grid-2 detail-grid">
          <div class="detail-main reveal-left">
            <span class="badge badge-accent mb-2">CITC-Approved Customs Company</span>
            <h2>Customs Clearance Services in Saudi Arabia</h2>
            <span class="gold-divider"></span>
            <p>
              Navigating customs declaration and import requirements is essential for uninterrupted trade. SONA – Skywave Logistic Service is a CITC-approved customs clearance company providing structured clearance and compliance advisory.
            </p>
            <p>
              We support commercial importers and individual shipments with customs consulting, regulatory compliance advisory, VAT and customs-duty processing, and customs declaration SOP development across Saudi ports.
            </p>

            <div class="notice-callout">
              <strong>Low-Value Clearance Statement:</strong>
              <p class="mb-0">
                The company states that low-value shipments can be cleared within four hours, subject to applicable requirements and shipment conditions.
              </p>
            </div>
          </div>

          <div class="detail-sidebar reveal-right delay-1">
            <div class="card sidebar-box mb-3">
              <h4>Customs Clearance Scope</h4>
              <ul class="check-list">
                <li>Commercial customs clearance</li>
                <li>Individual customs clearance</li>
                <li>Customs consulting & regulatory advisory</li>
                <li>VAT and customs-duty processing</li>
                <li>Customs declaration SOP development</li>
              </ul>
            </div>
            <div class="section-photo-card">
              <img 
                src="/skywave-customs-clearance-saudi-arabia.webp" 
                alt="Customs clearance Manifest inspection and container logistics operations in Saudi Arabia" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">Port Manifest Inspection & Cargo Clearance</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: E-COMMERCE LOGISTICS DETAIL (#ecommerce) -->
    <section id="ecommerce" class="section bg-animated-grid border-top">
      <div class="section-ambient-glow section-ambient-glow-blue"></div>
      <div class="container">
        <div class="grid-2 detail-grid align-items-stretch">
          <div class="detail-main flex-col-justify">
            <div>
              <span class="badge badge-accent mb-2">Online Merchant Infrastructure</span>
              <h2>E-Commerce Logistics Solutions in Saudi Arabia</h2>
              <span class="gold-divider"></span>
              <p>
                From inventory to final delivery, Skywave Logistics helps e-commerce businesses manage the operational side of getting orders to customers.
              </p>
              <p>
                Our integrated e-commerce solutions bring together secure warehousing, real-time inventory management, automated order pick-and-pack fulfillment, order visibility, and reliable last-mile delivery network support for online brands in Saudi Arabia.
              </p>
            </div>
            
            <div class="notice-callout mt-3">
              <strong>E-Commerce Operations Advantage:</strong>
              <p class="mb-0">
                Integrated barcode scanning, automated pick-and-pack workflows, branded box packaging, and fast last-mile handover tailored for digital merchants across Saudi Arabia.
              </p>
            </div>
          </div>

          <div class="detail-sidebar reveal-right delay-1">
            <div class="card sidebar-box mb-3">
              <h4>E-Commerce Services</h4>
              <ul class="check-list">
                <li>Warehousing & SKU management</li>
                <li>Inventory control & order processing</li>
                <li>Order fulfillment & packaging</li>
                <li>Last-mile delivery coordination</li>
                <li>Real-time order tracking visibility</li>
              </ul>
            </div>
            <div class="section-photo-card">
              <img 
                src="/skywave-ecommerce-logistics-fulfillment.webp" 
                alt="Skywave Logistics e-commerce fulfillment and last-mile parcel delivery operations" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">E-Commerce Parcel Sorting & Dispatch</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: B2B LOGISTICS DETAIL (#b2b) -->
    <section id="b2b" class="section bg-animated-transit border-top">
      <div class="section-ambient-glow section-ambient-glow-gold"></div>
      <div class="container">
        <div class="grid-2 detail-grid align-items-stretch">
          <div class="detail-main flex-col-justify">
            <div>
              <span class="badge badge-accent mb-2">Dedicated Commercial Fleet</span>
              <h2>B2B Logistics Services in Saudi Arabia</h2>
              <span class="gold-divider"></span>
              <p>
                Business-to-business transportation requires absolute reliability. Skywave Logistics provides dedicated commercial freight and document transport for enterprises, companies, and organizations across Saudi Arabia.
              </p>
              <p>
                We deploy dedicated fleets and professional drivers for scheduled business supplies, critical document transport, and time-sensitive commercial orders with real-time tracking visibility.
              </p>
            </div>

            <div class="notice-callout mt-3">
              <strong>Enterprise SLA Commitment:</strong>
              <p class="mb-0">
                100% On-Time Delivery — Every Shipment, Every Time. Dedicated commercial vehicles, safety-vetted drivers, recurring scheduled routes, and proof-of-delivery (POD) receipt confirmation for corporate clients.
              </p>
            </div>
          </div>

          <div class="detail-sidebar reveal-right delay-1">
            <div class="card sidebar-box mb-3">
              <h4>B2B Transport Solutions</h4>
              <ul class="check-list">
                <li>Dedicated fleet deployment</li>
                <li>Professional, safety-vetted drivers</li>
                <li>Business supplies & cargo transit</li>
                <li>Confidential document transport</li>
                <li>Scheduled commercial deliveries</li>
              </ul>
            </div>
            <div class="section-photo-card">
              <img 
                src="/skywave-b2b-business-delivery.webp" 
                alt="Skywave Logistics B2B dedicated business delivery handover to Saudi enterprise customer" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">Dedicated B2B Delivery Handover</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 8: SAME-DAY DELIVERY DETAIL (#same-day-delivery) -->
    <section id="same-day-delivery" class="section bg-animated-dots border-top">
      <div class="section-ambient-glow section-ambient-glow-emerald"></div>
      <div class="container">
        <div class="grid-2 detail-grid align-items-stretch">
          <div class="detail-main flex-col-justify">
            <div>
              <span class="badge badge-accent mb-2">Express Commercial Transport</span>
              <h2>Same-Day Delivery Services for Businesses</h2>
              <span class="gold-divider"></span>
              <p>
                When urgent commercial requirements arise, Skywave Logistics provides responsive same-day delivery solutions tailored for business operations.
              </p>
              <p>
                Our express dispatch workflow prioritizes time-sensitive shipments, critical replacement parts, urgent supplies, and high-priority business documents with dedicated drivers and real-time tracking.
              </p>
            </div>

            <div class="notice-callout mt-3">
              <strong>Express Rapid Dispatch Standard:</strong>
              <p class="mb-0">
                Priority express dispatch for time-sensitive commercial orders, critical spare parts, and urgent corporate documentation across Riyadh, Jeddah, and Dammam.
              </p>
            </div>
          </div>

          <div class="detail-sidebar reveal-right delay-1">
            <div class="card sidebar-box mb-3">
              <h4>Express Same-Day Highlights</h4>
              <ul class="check-list">
                <li>Time-sensitive business orders</li>
                <li>Critical commercial supplies & spares</li>
                <li>Urgent corporate document delivery</li>
                <li>Dedicated fleet dispatch</li>
                <li>Real-time order tracking</li>
              </ul>
            </div>
            <div class="section-photo-card">
              <img 
                src="/skywave-same-day-delivery-saudi.webp" 
                alt="Skywave Logistics express same-day delivery vehicle operating in Saudi Arabia" 
                class="section-photo-img" 
                loading="lazy"
                decoding="async">
              <div class="photo-caption-badge">Express Same-Day Commercial Transit</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 9: WHY SKYWAVE LOGISTICS (#why-skywave) -->
    <section id="why-skywave" class="section bg-animated-transit border-top">
      <div class="section-ambient-glow section-ambient-glow-gold"></div>
      <div class="container">
        <div class="section-header reveal">
          <span class="badge badge-primary">Core Values</span>
          <h2>Why Businesses Choose Skywave Logistics</h2>
          <span class="gold-divider"></span>
          <p>Built upon four corporate values explicitly defined in our company profile.</p>
        </div>

        <div class="grid-4">
          <div class="card pillar-full-card reveal delay-1">
            <div class="p-num">01</div>
            <h4>Excellence</h4>
            <p>Delivering superior quality with precision in every move and logistics deployment.</p>
          </div>
          <div class="card pillar-full-card reveal delay-2">
            <div class="p-num">02</div>
            <h4>Professionalism</h4>
            <p>Reliable service driven by trained experts, professional drivers, and strong corporate ethics.</p>
          </div>
          <div class="card pillar-full-card reveal delay-3">
            <div class="p-num">03</div>
            <h4>Service Level</h4>
            <p>Consistent performance, operational tracking, and dependable transport results.</p>
          </div>
          <div class="card pillar-full-card reveal delay-4">
            <div class="p-num">04</div>
            <h4>Your Growth</h4>
            <p>Logistics solutions designed to expand alongside the customer's business needs in Saudi Arabia.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 10: SAUDI ARABIA LOCATION SCOPE (#location) -->
    <section id="location" class="section bg-animated-map-grid border-top">
      <div class="section-ambient-glow section-ambient-glow-blue"></div>
      <div class="container">
        <div class="section-header text-center reveal">
          <span class="badge badge-accent">Geographic Positioning</span>
          <h2>Logistics Services Across Saudi Arabia</h2>
          <span class="gold-divider"></span>
          <p>SONA – Skywave Logistic Service operates across Saudi Arabia with strategic hubs to support commercial supply chains.</p>
        </div>

        <div class="grid-2 location-grid align-items-center">
          <div class="location-info-card card reveal-left">
            <h3>Saudi Arabia Operating Scope</h3>
            <p class="mb-3">
              Skywave Logistics provides comprehensive commercial transport, warehouse fulfillment, and customs clearance services throughout the Kingdom of Saudi Arabia.
            </p>

            <div class="hub-location-item">
              <div class="hub-icon-dot"></div>
              <div>
                <strong class="hub-title">Head Office:</strong>
                <span class="hub-val">Riyadh, Malaz District</span>
              </div>
            </div>

            <div class="hub-location-item">
              <div class="hub-icon-dot gold"></div>
              <div>
                <strong class="hub-title">Other Major Hubs:</strong>
                <span class="hub-val">Dammam, Jeddah</span>
              </div>
            </div>

            <div class="hub-location-item">
              <div class="hub-icon-dot accent"></div>
              <div>
                <strong class="hub-title">Operating Scope:</strong>
                <span class="hub-val">Kingdom-Wide Logistics & Customs Coverage</span>
              </div>
            </div>
          </div>

          <div class="location-map-card card reveal-right delay-1">
            <h4 class="map-title mb-2">Location Map & Operating Scope</h4>
            <div class="map-responsive-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d216.88912794453492!2d46.7361728!3d24.6570229!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDM5JzI1LjEiTiA0NsKwNDQnMTAuOCJF!5e1!3m2!1sen!2sin!4v1787158858494!5m2!1sen!2sin"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                title="Skywave Logistics Location Map">
              </iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 11: AEO/GEO-OPTIMIZED FAQ SECTION (#faq) -->
    <section id="faq" class="section bg-animated-dots border-top">
      <div class="section-ambient-glow section-ambient-glow-emerald"></div>
      <div class="container">
        <div class="section-header reveal">
          <span class="badge badge-primary">Answer Engine Optimization</span>
          <h2>Frequently Asked Questions About Skywave Logistics</h2>
          <span class="gold-divider"></span>
          <p>Direct, factual answers regarding Skywave Logistics' capabilities in Saudi Arabia.</p>
        </div>

        <div class="faq-list">
          <div class="faq-card reveal" *ngFor="let item of faqs; let i = index">
            <button class="faq-question" (click)="toggleFaq(i)" [attr.aria-expanded]="item.open">
              <span>{{ item.q }}</span>
              <span class="faq-icon" [class.rotated]="item.open">&plus;</span>
            </button>
            <div class="faq-answer" *ngIf="item.open">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 12: CONTACT & EXACT GOOGLE MAPS EMBED (#contact) -->
    <section id="contact" class="section bg-animated-grid border-top">
      <div class="section-ambient-glow section-ambient-glow-gold"></div>
      <div class="container">
        <div class="section-header text-center reveal">
          <span class="badge badge-accent">Get in Touch</span>
          <h2>Contact Skywave Logistics</h2>
          <span class="gold-divider"></span>
          <p class="cta-sub">
            Looking for a logistics partner in Saudi Arabia? Tell us about your logistics requirements and our team can discuss the appropriate service for your business.
          </p>
        </div>

        <div class="grid-2 contact-grid">
          <!-- Form -->
          <div class="form-container reveal-left">
            <h3>Request a Logistics Consultation</h3>

            <div class="alert alert-success" *ngIf="submitSuccess">
              <strong>Request Received!</strong>
              <p>{{ successMessage }}</p>
              <a [href]="whatsappUrl" target="_blank" class="btn btn-whatsapp-submit mt-2">
                &rarr; Send Lead Details via WhatsApp (+966 57 009 7287)
              </a>
            </div>

            <div class="alert alert-info mb-4" *ngIf="!submitSuccess">
              <small><strong>Frontend Abstraction Layer:</strong> Form input validation is active. Connecting to API service handler upon submission.</small>
            </div>

            <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form" novalidate>
              <div class="form-group">
                <label for="fullName">Full Name <span class="req">*</span></label>
                <input 
                  type="text" 
                  id="fullName" 
                  name="fullName" 
                  [(ngModel)]="formData.fullName" 
                  required 
                  minlength="2"
                  #fullName="ngModel"
                  [class.is-invalid]="(fullName.touched || fullName.dirty) && fullName.invalid"
                  [class.is-valid]="fullName.touched && fullName.valid"
                  class="form-control"
                  placeholder="e.g. Abdullah Al-Mansoor">
                <span class="form-error" *ngIf="(fullName.touched || fullName.dirty) && fullName.errors?.['required']">Full name is required.</span>
                <span class="form-error" *ngIf="(fullName.touched || fullName.dirty) && fullName.errors?.['minlength']">Name must be at least 2 characters.</span>
              </div>

              <div class="form-group">
                <label for="companyName">Company Name <span class="req">*</span></label>
                <input 
                  type="text" 
                  id="companyName" 
                  name="companyName" 
                  [(ngModel)]="formData.companyName" 
                  required 
                  #companyName="ngModel"
                  [class.is-invalid]="(companyName.touched || companyName.dirty) && companyName.invalid"
                  [class.is-valid]="companyName.touched && companyName.valid"
                  class="form-control"
                  placeholder="e.g. Al-Skywave Solutions">
                <span class="form-error" *ngIf="(companyName.touched || companyName.dirty) && companyName.errors?.['required']">Company name is required.</span>
              </div>

              <div class="grid-2 form-row">
                <div class="form-group">
                  <label for="email">Work Email <span class="req">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    [(ngModel)]="formData.email" 
                    required 
                    email 
                    #email="ngModel"
                    [class.is-invalid]="(email.touched || email.dirty) && email.invalid"
                    [class.is-valid]="email.touched && email.valid"
                    class="form-control"
                    placeholder="name@company.sa">
                  <span class="form-error" *ngIf="(email.touched || email.dirty) && email.errors?.['required']">Email address is required.</span>
                  <span class="form-error" *ngIf="(email.touched || email.dirty) && email.errors?.['email']">Please enter a valid email address.</span>
                </div>

                <div class="form-group">
                  <label for="phone">Phone Number <span class="req">*</span></label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    [(ngModel)]="formData.phone" 
                    required 
                    pattern="[+0-9\s()-]{7,20}"
                    #phone="ngModel"
                    [class.is-invalid]="(phone.touched || phone.dirty) && phone.invalid"
                    [class.is-valid]="phone.touched && phone.valid"
                    class="form-control"
                    placeholder="+966 5X XXX XXXX">
                  <span class="form-error" *ngIf="(phone.touched || phone.dirty) && phone.errors?.['required']">Phone number is required.</span>
                  <span class="form-error" *ngIf="(phone.touched || phone.dirty) && phone.errors?.['pattern']">Enter a valid phone number (e.g. +966 5X XXX XXXX).</span>
                </div>
              </div>

              <div class="form-group">
                <label for="serviceRequired">Service Required <span class="req">*</span></label>
                <select 
                  id="serviceRequired" 
                  name="serviceRequired" 
                  [(ngModel)]="formData.serviceRequired" 
                  required 
                  #serviceRequired="ngModel"
                  [class.is-invalid]="(serviceRequired.touched || serviceRequired.dirty) && serviceRequired.invalid"
                  [class.is-valid]="serviceRequired.touched && serviceRequired.valid"
                  class="form-control">
                  <option value="" disabled selected>Select a Service</option>
                  <option value="Fulfillment Services">Warehouse Fulfillment & WMS</option>
                  <option value="Customs Clearance">Customs Clearance & Advisory</option>
                  <option value="E-Commerce Logistics">E-Commerce Logistics Solutions</option>
                  <option value="B2B Logistics">B2B Commercial Delivery</option>
                  <option value="Same-Day Delivery">Same-Day Business Express</option>
                  <option value="General Consultation">General B2B Consultation</option>
                </select>
                <span class="form-error" *ngIf="(serviceRequired.touched || serviceRequired.dirty) && serviceRequired.errors?.['required']">Please select a service.</span>
              </div>

              <div class="form-group">
                <label for="message">Logistics Requirements & Details <span class="req">*</span></label>
                <textarea 
                  id="message" 
                  name="message" 
                  [(ngModel)]="formData.message" 
                  required 
                  minlength="10"
                  rows="4"
                  #message="ngModel"
                  [class.is-invalid]="(message.touched || message.dirty) && message.invalid"
                  [class.is-valid]="message.touched && message.valid"
                  class="form-control"
                  placeholder="Describe your cargo volume, warehousing needs, or customs requirements..."></textarea>
                <span class="form-error" *ngIf="(message.touched || message.dirty) && message.errors?.['required']">Please describe your requirements.</span>
                <span class="form-error" *ngIf="(message.touched || message.dirty) && message.errors?.['minlength']">Please provide at least 10 characters.</span>
              </div>

              <button 
                type="submit" 
                class="btn btn-primary btn-lg w-full">
                <span *ngIf="!isSubmitting">Request Consultation</span>
                <span *ngIf="isSubmitting">Processing Request...</span>
              </button>
            </form>
          </div>

          <!-- Verified Info & Exact Google Map Embed Column -->
          <div class="contact-info-col">
            <div class="card corporate-info-card">
              <h3>Verified Operating Contact Info</h3>
              
              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Entity Name</span>
                  <span class="c-val">SONA – Skywave Logistic Service</span>
                  <span class="c-val-ar" dir="rtl">{{ config.config.nameAr }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Commercial Registration</span>
                  <span class="c-val-highlight">CR: {{ config.config.commercialRegistration }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Operating Scope</span>
                  <span class="c-val">{{ config.config.operatingRegionEn }}</span>
                  <span class="c-sub">{{ config.config.contact.address }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Official Email</span>
                  <span class="c-val"><a href="mailto:info&#64;skywave-logistics.com" style="color: inherit; text-decoration: none;">info&#64;skywave-logistics.com</a></span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Phone & WhatsApp</span>
                  <span class="c-val">Phone: {{ config.config.contact.phone }}</span>
                  <span class="c-val">WhatsApp: {{ config.config.contact.whatsapp }}</span>
                </div>
              </div>

              <div class="c-info-item">
                <div class="c-icon">&bull;</div>
                <div>
                  <span class="c-label">Business Hours</span>
                  <span class="c-val">{{ config.config.contact.businessHours }}</span>
                </div>
              </div>
            </div>

            <!-- EXACT User-Requested Responsive Google Maps Embed -->
            <div class="google-map-wrapper mt-4">
              <h4 class="map-title mb-2">Location Map</h4>
              <div class="map-responsive-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d216.88912794453492!2d46.7361728!3d24.6570229!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDM5JzI1LjEiTiA0NsKwNDQnMTAuOCJF!5e1!3m2!1sen!2sin!4v1787158858494!5m2!1sen!2sin"
                  width="600"
                  height="450"
                  style="border:0;"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="strict-origin-when-cross-origin"
                  title="Skywave Logistics Location Map">
                </iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `,
  styles: [`
    .border-top { border-top: 1px solid var(--color-border); }
    .bg-white { background: var(--color-surface); }
    .bg-light { background: var(--color-bg); }
    .mb-0 { margin-bottom: 0; }
    .mb-2 { margin-bottom: 0.5rem; }
    .mb-4 { margin-bottom: 1.5rem; }
    .mt-3 { margin-top: 1rem; }
    .mt-4 { margin-top: 2rem; }

    /* Photography Cards & Art-Directed Containers */
    .hero-photo-container {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: var(--color-primary-dark);
    }
    .hero-photo-img {
      width: 100%;
      height: 380px;
      object-fit: cover;
      object-position: center;
      display: block;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .hero-photo-container:hover .hero-photo-img {
      transform: scale(1.03);
    }
    .hero-photo-overlay {
      position: absolute;
      bottom: 1rem;
      left: 1rem;
      right: 1rem;
      background: rgba(16, 42, 58, 0.88);
      backdrop-filter: blur(10px);
      padding: 0.6rem 1rem;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1px solid rgba(112, 212, 75, 0.5);
    }
    .hero-photo-tag {
      font-size: 0.8rem;
      font-weight: 700;
      color: #FFFFFF;
      letter-spacing: 0.04em;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .hero-pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #70D44B;
      box-shadow: 0 0 10px #70D44B;
    }

    .services-banner-card {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--color-border);
      background: var(--color-surface);
    }
    .services-banner-img {
      width: 100%;
      height: 280px;
      object-fit: cover;
      object-position: center;
      display: block;
      transition: transform 0.5s ease;
    }
    .services-banner-card:hover .services-banner-img {
      transform: scale(1.02);
    }

    .section-photo-card {
      position: relative;
      border-radius: var(--radius-md);
      overflow: hidden;
      box-shadow: var(--shadow-md);
      border: 1px solid var(--color-border);
      background: var(--color-surface);
    }
    .section-photo-img {
      width: 100%;
      height: 240px;
      object-fit: cover;
      object-position: center;
      display: block;
      transition: transform 0.5s ease;
    }
    .section-photo-card:hover .section-photo-img {
      transform: scale(1.03);
    }
    .photo-caption-badge {
      position: absolute;
      bottom: 0.75rem;
      left: 0.75rem;
      background: rgba(16, 42, 58, 0.88);
      color: #FFFFFF;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    /* Ambient Glow for Hero */
    .hero-bg-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(90px);
      pointer-events: none;
      opacity: 0.35;
      animation: floatOrb 10s ease-in-out infinite alternate;
    }
    .hero-bg-glow-1 {
      width: 400px;
      height: 400px;
      top: -15%;
      right: 10%;
      background: radial-gradient(circle, rgba(112, 212, 75, 0.3) 0%, rgba(36, 87, 125, 0) 70%);
    }
    .hero-bg-glow-2 {
      width: 450px;
      height: 450px;
      bottom: -20%;
      left: 5%;
      background: radial-gradient(circle, rgba(200, 151, 42, 0.25) 0%, rgba(23, 71, 101, 0) 70%);
      animation-delay: -5s;
    }
    @keyframes floatOrb {
      0% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(30px, 20px) scale(1.1); }
      100% { transform: translate(-25px, -20px) scale(0.92); }
    }

    /* Hero entrance animations */
    .animate-fade-up {
      animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
    }
    .animate-fade-in {
      animation: heroFadeIn 0.8s ease backwards;
    }
    .animate-float {
      animation: heroFloatIn 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards;
    }
    @keyframes heroFadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes heroFadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes heroFloatIn {
      from { opacity: 0; transform: translateY(40px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Hero image glossy light sheen sweep */
    .hero-photo-container::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 60%;
      height: 100%;
      background: linear-gradient(
        90deg,
        rgba(255, 255, 255, 0) 0%,
        rgba(255, 255, 255, 0.18) 50%,
        rgba(255, 255, 255, 0) 100%
      );
      transform: skewX(-20deg);
      transition: left 0.85s ease;
      pointer-events: none;
    }
    .hero-photo-container:hover::after {
      left: 150%;
    }

    .hero-section {
      background: linear-gradient(135deg, #0A1E2D 0%, #174765 100%) !important;
      color: #FFFFFF !important;
      padding: 3.5rem 0 4.5rem 0;
      position: relative;
      overflow: hidden;
    }
    .hero-badge { 
      margin-bottom: 1.25rem; 
      background-color: rgba(112, 212, 75, 0.22);
      color: #70D44B !important;
      border: 1px solid #70D44B;
      font-weight: 700;
      letter-spacing: 0.04em;
    }
    .hero-content h1 { 
      color: #FFFFFF !important; 
      font-weight: 800;
      font-size: 2.75rem;
      line-height: 1.2;
      margin-bottom: 1.25rem;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
    }
    .hero-sub {
      color: #D3E6F5 !important;
      font-size: 1.15rem;
      line-height: 1.6;
      margin-bottom: 2rem;
      max-width: 620px;
      font-weight: 400;
    }
    .hero-ctas {
      display: flex;
      gap: 1.25rem;
      flex-wrap: wrap;
      margin-bottom: 2.25rem;
    }
    .hero-pillars-row {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      border-top: 1px solid rgba(169, 209, 234, 0.2);
      padding-top: 1.25rem;
    }
    .h-pillar {
      font-size: 0.875rem;
      color: #D3E6F5;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-weight: 500;
    }
    .h-icon { color: var(--color-accent); font-weight: bold; }

    /* Location Section & Hubs */
    .location-grid { gap: 2rem; }
    .location-info-card {
      border-top: 4px solid var(--color-gold, #C58B00);
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .hub-location-item {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.85rem 1rem;
      background: var(--color-sky-tint);
      border-radius: var(--radius-md);
      border-left: 4px solid var(--color-primary-dark);
    }
    .hub-icon-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--color-primary-dark);
      flex-shrink: 0;
    }
    .hub-icon-dot.gold { background: #C58B00; }
    .hub-icon-dot.accent { background: #70D44B; }
    .hub-title { color: var(--color-primary-dark); font-size: 0.95rem; font-family: var(--font-heading); margin-right: 0.35rem; }
    .hub-val { color: var(--color-text-main); font-weight: 600; font-size: 0.95rem; }

    .hero-placeholder { min-height: 360px; }
    .hero-card-tags {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
      flex-wrap: wrap;
      justify-content: center;
    }
    .h-tag {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(169, 209, 234, 0.3);
      color: var(--color-light-blue);
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-sm);
      font-size: 0.75rem;
    }

    /* Trust / About */
    .trust-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3.5rem;
      align-items: center;
    }
    .trust-lead { font-size: 1.1rem; font-weight: 500; color: var(--color-primary-dark); margin-bottom: 1rem; }
    .positioning-box {
      background: var(--color-sky-tint);
      border-left: 4px solid var(--color-accent);
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-md);
      margin: 1.5rem 0;
    }
    .p-quote { font-family: var(--font-heading); font-weight: 700; font-size: 1.2rem; color: var(--color-primary-dark); }
    .p-sub { color: var(--color-text-muted); font-size: 0.9rem; }
    .trust-meta-box {
      background: var(--color-sky-tint);
      border: 1px solid var(--color-light-blue);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .meta-item { display: flex; justify-content: space-between; font-size: 0.875rem; }
    .meta-lbl { color: var(--color-text-muted); }
    .meta-val { font-weight: 700; color: var(--color-primary-dark); }

    .corporate-highlights-card h3 { margin-bottom: 1rem; font-size: 1.2rem; }
    .strengths-list { list-style: none; }
    .strengths-list li { margin-bottom: 0.75rem; font-size: 0.9rem; color: var(--color-text-muted); }

    /* Service Cards */
    .service-card { position: relative; }
    .service-icon-box {
      width: 52px;
      height: 52px;
      border-radius: var(--radius-md);
      background: var(--color-sky-tint);
      color: var(--color-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.25rem;
      transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease, color 0.3s ease;
    }
    .service-card:hover .service-icon-box {
      transform: translateY(-4px) scale(1.12);
      background: var(--color-primary-dark);
      color: var(--color-accent);
    }
    .service-card h3 { font-size: 1.3rem; margin-bottom: 0.75rem; }
    .card-link {
      margin-top: auto;
      text-decoration: none;
      font-family: var(--font-heading);
      font-weight: 700;
      color: var(--color-primary);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      transition: transform 0.25s ease, color 0.25s ease;
    }
    .service-card:hover .card-link {
      transform: translateX(4px);
      color: var(--color-accent-dark);
    }

    .service-cta-card {
      background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
      color: #FFFFFF;
      justify-content: center;
    }
    .service-cta-card h3 { color: #FFFFFF; margin-bottom: 0.75rem; }
    .service-cta-card p { color: var(--color-light-blue); margin-bottom: 1.5rem; }

    /* Detail Sections */
    .detail-grid { gap: 3rem; }
    .detail-main h2 {
      margin-top: 0.35rem;
      margin-bottom: 0.65rem;
      font-size: 2rem;
      line-height: 1.25;
    }
    .detail-main .gold-divider {
      margin-top: 0.5rem;
      margin-bottom: 1.35rem;
    }
    .detail-main p {
      margin-bottom: 1.15rem;
      line-height: 1.65;
    }
    .align-items-stretch { align-items: stretch; }
    .flex-col-justify {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }
    .check-list { list-style: none; margin-top: 0.75rem; }
    .check-list li { margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--color-text-muted); }
    .check-list li::before { content: '✓'; color: var(--color-accent-dark); margin-right: 0.5rem; font-weight: bold; }
    .sidebar-box { background: var(--color-sky-tint); border: 1px solid var(--color-light-blue); }
    .sidebar-box h4 { font-size: 1.1rem; margin-bottom: 0.5rem; }

    .process-step {
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
    }
    .process-step:hover {
      transform: translateY(-4px);
      border-color: var(--color-accent);
      box-shadow: 0 10px 20px rgba(16, 42, 58, 0.08);
    }
    .process-step:hover .step-number {
      background: var(--color-accent);
      color: var(--color-primary-dark);
      transform: scale(1.1);
    }
    .step-number {
      transition: all 0.3s ease;
    }

    .notice-callout {
      background: var(--color-sky-tint);
      border-left: 4px solid var(--color-primary);
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-md);
      margin: 1.5rem 0;
      font-size: 0.95rem;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .notice-callout:hover {
      transform: translateX(4px);
      box-shadow: 0 6px 16px rgba(16, 42, 58, 0.06);
    }

    .pillar-full-card { position: relative; }
    .p-num { font-family: var(--font-heading); font-weight: 800; font-size: 1.4rem; color: var(--color-accent-dark); margin-bottom: 0.35rem; }

    /* FAQ */
    .faq-list { max-width: 840px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem; }
    .faq-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      transition: all 0.3s ease;
    }
    .faq-card:hover {
      border-color: var(--color-light-blue);
      box-shadow: 0 6px 18px rgba(16, 42, 58, 0.06);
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
    .faq-icon {
      font-size: 1.25rem;
      color: var(--color-accent-dark);
      font-weight: bold;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: inline-block;
    }
    .faq-icon.rotated {
      transform: rotate(45deg);
    }
    .faq-answer { padding: 0 1.5rem 1.25rem 1.5rem; font-size: 0.95rem; color: var(--color-text-muted); line-height: 1.6; }

    /* Contact Form & Google Map Wrapper */
    .contact-grid { gap: 3.5rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1.1rem; }
    .form-group label { font-family: var(--font-heading); font-weight: 600; font-size: 0.9rem; color: var(--color-primary-dark); }
    .req { color: #DC2626; }
    .form-control {
      width: 100%;
      padding: 0.75rem 1rem;
      font-family: var(--font-body);
      font-size: 0.95rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-bg);
    }
    .form-control:focus {
      background: #FFFFFF;
      border-color: var(--color-primary);
      outline: none;
      box-shadow: 0 0 0 3px rgba(36, 87, 125, 0.15);
    }
    .w-full { width: 100%; }

    /* Form validation styles */
    .form-control.is-invalid {
      border-color: #DC2626;
      background-color: #FFF5F5;
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
    }
    .form-control.is-valid {
      border-color: #16A34A;
      background-color: #F0FDF4;
      box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
    }
    .form-control {
      transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
    }
    .form-error {
      display: block;
      color: #DC2626;
      font-size: 0.78rem;
      font-weight: 600;
      margin-top: 0.25rem;
      padding-left: 0.25rem;
    }

    /* Gold Brand Accent Decorations */
    .hero-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #C8972A 0%, #E8B84B 50%, #C8972A 100%);
      z-index: 1;
    }
    .hero-section {
      position: relative;
    }
    .hero-gold-accent {
      display: inline-block;
      width: 48px;
      height: 3px;
      background: linear-gradient(90deg, #C8972A, #E8B84B);
      border-radius: 2px;
      margin-bottom: 1rem;
    }

    /* Gold section divider line */
    .gold-divider {
      display: block;
      width: 52px;
      height: 4px;
      border-radius: 2px;
      background: linear-gradient(90deg, #C8972A, #E8B84B 60%, rgba(200,151,42,0.3));
      margin: 0.75rem 0 1.25rem 0;
    }
    .section-header .gold-divider {
      margin: 0.5rem auto 1.25rem auto;
    }

    /* Gold left-border on positioning box */
    .positioning-box {
      background: linear-gradient(135deg, #FFFBF0 0%, var(--color-sky-tint) 100%) !important;
      border-left: 4px solid #C8972A !important;
    }
    .p-quote { color: #1C2B5E !important; }

    /* Gold top-border on corporate info card */
    .corporate-info-card { border-top: 4px solid #C8972A !important; }

    /* Gold color on service card arrows & links */
    .card-link:hover { color: #C8972A !important; }

    /* Gold accent on location info card */
    .location-info-card { border-top: 4px solid #C8972A !important; }

    /* Gold notice callout */
    .notice-callout-gold {
      background: linear-gradient(135deg, #FFFBF0, #FFF8E6);
      border-left: 4px solid #C8972A;
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-md);
      margin: 1.5rem 0;
      font-size: 0.95rem;
    }

    /* Gold trust-meta top border */
    .trust-meta-box {
      border-top: 3px solid rgba(200, 151, 42, 0.5) !important;
    }

    /* Gold pulse animation for hero dot */
    @keyframes goldPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(200, 151, 42, 0.7); }
      50% { box-shadow: 0 0 0 8px rgba(200, 151, 42, 0); }
    }
    .hero-pulse-dot-gold {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #C8972A;
      animation: goldPulse 2s ease-in-out infinite;
    }

    .corporate-info-card { border-top: 4px solid var(--color-accent); margin-bottom: 1.5rem; }
    .c-info-item { display: flex; gap: 0.85rem; margin-bottom: 1rem; align-items: flex-start; }
    .c-icon {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--color-sky-tint);
      color: var(--color-primary-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-weight: bold;
    }
    .c-label { display: block; font-size: 0.75rem; text-transform: uppercase; color: var(--color-text-muted); }
    .c-val { display: block; font-size: 0.95rem; font-weight: 600; color: var(--color-primary-dark); }
    .c-val-ar { display: block; font-size: 0.9rem; color: var(--color-accent-dark); font-family: var(--font-heading); }
    .c-val-highlight { font-family: var(--font-heading); font-weight: 700; color: var(--color-accent-dark); font-size: 1.05rem; }
    .c-sub { display: block; font-size: 0.85rem; color: var(--color-text-muted); }

    /* Responsive Google Map Wrapper */
    .google-map-wrapper {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      box-shadow: var(--shadow-sm);
    }
    .map-title { font-size: 1.1rem; color: var(--color-primary-dark); }
    .map-responsive-container {
      position: relative;
      width: 100%;
      padding-bottom: 65%; /* 4:3 Aspect ratio for map */
      height: 0;
      overflow: hidden;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
    }
    .map-responsive-container iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100% !important;
      height: 100% !important;
      border: 0;
    }

    /* ==============================
       RESPONSIVE: TABLET 992px
    ================================ */
    @media (max-width: 992px) {
      .hero-container { grid-template-columns: 1fr; gap: 2rem; }
      .hero-visual-box { display: none; } /* hide photo on tablet to keep hero clean */
      .trust-grid { grid-template-columns: 1fr; }
      .detail-grid { grid-template-columns: 1fr; }
      .contact-grid { grid-template-columns: 1fr; gap: 2rem; }
      .location-grid { grid-template-columns: 1fr; gap: 1.5rem; }
      .form-row { grid-template-columns: 1fr; }
    }

    /* ==============================
       RESPONSIVE: MOBILE 768px
    ================================ */
    @media (max-width: 768px) {
      /* Section spacing */
      .section { padding: 2.75rem 0; }
      .section-header { margin-bottom: 1.75rem; }
      .section-header h2 { font-size: 1.55rem; font-weight: 800; }
      .section-header p { font-size: 0.975rem; }

      /* Hero */
      .hero-section { padding: 2.5rem 0 3rem 0; }
      .hero-container { grid-template-columns: 1fr; gap: 0; }
      .hero-content h1 { font-size: 1.9rem; line-height: 1.25; }
      .hero-sub { font-size: 1rem; margin-bottom: 1.5rem; }
      .hero-ctas { gap: 0.75rem; }
      .hero-ctas .btn { padding: 0.75rem 1.25rem; font-size: 0.95rem; }
      .hero-pillars-row { gap: 0.85rem; padding-top: 1rem; }
      .h-pillar { font-size: 0.8rem; }
      .hero-badge { font-size: 0.75rem; margin-bottom: 1rem; }

      /* Cards */
      .card { padding: 1.25rem; border-radius: var(--radius-md); }
      .card:hover { transform: none; } /* disable hover lift on touch */

      /* Service detail sections */
      .detail-grid { gap: 1.5rem; }
      .detail-main { order: 1; }
      .detail-sidebar { order: 2; }
      .detail-main h2 { font-size: 1.5rem; }
      .check-list li { font-size: 0.875rem; }
      .notice-callout { padding: 1rem 1.25rem; font-size: 0.9rem; }

      /* Photo cards */
      .section-photo-img { height: 200px; }
      .services-banner-img { height: 200px; }
      .hero-photo-img { height: 240px; }

      /* Why Skywave grid */
      .grid-4 { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
      .pillar-full-card { padding: 1.25rem; }

      /* FAQ */
      .faq-question { padding: 1rem 1.25rem; font-size: 0.95rem; }
      .faq-answer { padding: 0 1.25rem 1rem 1.25rem; font-size: 0.875rem; }

      /* Contact */
      .contact-grid { gap: 1.5rem; }
      .form-container h3 { font-size: 1.3rem; }
      .corporate-info-card { margin-bottom: 1rem; }
      .google-map-wrapper { padding: 1rem; }

      /* Location */
      .location-grid { grid-template-columns: 1fr; gap: 1.5rem; }
      .location-map-card { padding: 1rem; }
      .hub-location-item { padding: 0.65rem 0.85rem; }
      .map-responsive-container { padding-bottom: 70%; }

      /* About section */
      .trust-grid { grid-template-columns: 1fr; gap: 2rem; }
      .trust-meta-box { padding: 1rem; }
      .positioning-box { padding: 1rem 1.25rem; }

      /* Footer responsive */
    }

    /* ==============================
       RESPONSIVE: SMALL MOBILE 480px
    ================================ */
    @media (max-width: 480px) {
      .section { padding: 2.5rem 0; }
      .hero-section { padding: 2rem 0 2.5rem 0; }
      .hero-content h1 { font-size: 1.65rem; }
      .hero-sub { font-size: 0.95rem; }
      .hero-ctas { flex-direction: column; }
      .hero-ctas .btn { width: 100%; justify-content: center; }
      .grid-4 { grid-template-columns: 1fr 1fr; gap: 0.75rem; }
      .card { padding: 1rem; }
      .section-header h2 { font-size: 1.4rem; }
      .faq-question { font-size: 0.875rem; }
    }
  `]
})
export class HomeComponent implements OnInit, AfterViewInit {
  faqs = [
    {
      q: 'What logistics services does Skywave Logistics provide?',
      a: 'SONA – Skywave Logistic Service provides warehouse fulfillment, CITC-approved customs clearance, e-commerce logistics, B2B commercial transport, and express same-day delivery services in Saudi Arabia.',
      open: true
    },
    {
      q: 'Does Skywave Logistics provide fulfillment services?',
      a: 'Yes, Skywave Logistics provides end-to-end warehouse fulfillment including inventory receiving, secure storage, picking, packing, last-mile dispatch, and WMS inventory tracking.',
      open: false
    },
    {
      q: 'Does Skywave Logistics provide customs clearance in Saudi Arabia?',
      a: 'Yes, Skywave Logistics is a CITC-approved customs clearance company providing commercial and individual customs clearance, VAT and duty processing, and SOP advisory.',
      open: false
    },
    {
      q: 'Does Skywave Logistics provide e-commerce logistics?',
      a: 'Yes, we provide e-commerce logistics covering warehousing, inventory management, pick-and-pack order fulfillment, order visibility, and last-mile delivery.',
      open: false
    },
    {
      q: 'Does Skywave Logistics provide B2B delivery services?',
      a: 'Yes, Skywave Logistics provides dedicated B2B transport solutions for corporate supplies, business documents, time-sensitive shipments, and commercial cargo.',
      open: false
    },
    {
      q: 'Where does Skywave Logistics operate?',
      a: 'Skywave Logistics operates across the Kingdom of Saudi Arabia, coordinating transport and fulfillment for commercial clients nation-wide.',
      open: false
    },
    {
      q: 'How can I contact Skywave Logistics?',
      a: 'You can submit a consultation request form on this page or connect directly via WhatsApp at +966 57 009 7287.',
      open: false
    }
  ];

  formData: ConsultationRequest = {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceRequired: '',
    message: ''
  };

  isSubmitting = false;
  submitSuccess = false;
  successMessage = '';
  formSubmitted = false;

  constructor(
    public config: ConfigService,
    private seoService: SeoService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    // Single-page canonical URL and JSON-LD schema
    this.seoService.updateSeo({
      title: 'Logistics Services in Saudi Arabia | Skywave Logistics',
      description: 'Skywave Logistics provides fulfillment, customs clearance, e-commerce logistics, B2B delivery and same-day logistics solutions for businesses across Saudi Arabia.',
      urlPath: '/',
      keywords: 'logistics services Saudi Arabia, logistics company Saudi Arabia, fulfillment services Saudi Arabia, customs clearance Saudi Arabia, B2B delivery Saudi Arabia',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://skywave-logistics.com/#organization',
            'name': 'SONA – Skywave Logistic Service',
            'alternateName': 'سونا – سكاي ويف للخدمات اللوجستية',
            'url': 'https://skywave-logistics.com/',
            'logo': 'https://skywave-logistics.com/favicon.ico',
            'identifier': 'CR: 1010285681',
            'description': 'Professional vehicle logistics, warehouse fulfillment, customs clearance, and business transportation solutions in Saudi Arabia.',
            'areaServed': {
              '@type': 'Country',
              'name': 'Saudi Arabia'
            }
          },
          {
            '@type': 'WebSite',
            '@id': 'https://skywave-logistics.com/#website',
            'url': 'https://skywave-logistics.com/',
            'name': 'SONA – Skywave Logistic Service',
            'publisher': {
              '@id': 'https://skywave-logistics.com/#organization'
            }
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://skywave-logistics.com/#faq',
            'mainEntity': this.faqs.map(faq => ({
              '@type': 'Question',
              'name': faq.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': faq.a
              }
            }))
          }
        ]
      }
    });
  }

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      });

      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        observer.observe(el);
      });
    }

    // Check for clean path in URL and scroll to matching section on load
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
      if (path && path !== 'home') {
        setTimeout(() => {
          const element = document.getElementById(path);
          if (element) {
            const isMobile = window.innerWidth <= 768;
            const headerOffset = isMobile ? 95 : 115;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 150);
      }
    }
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

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

  whatsappUrl = 'https://wa.me/966570097287';

  async onSubmit() {
    this.formSubmitted = true;

    if (!this.formData.fullName || !this.formData.email || !this.formData.companyName ||
        !this.formData.phone || !this.formData.serviceRequired || !this.formData.message) {
      return;
    }

    this.isSubmitting = true;
    try {
      const response = await this.contactService.submitConsultationRequest(this.formData);
      this.submitSuccess = response.success;
      this.successMessage = response.message;

      const waText = encodeURIComponent(
        `Hello Skywave Logistics,\n\nI submitted a consultation request on skywave-logistics.com:\n\n*Name:* ${this.formData.fullName}\n*Company:* ${this.formData.companyName}\n*Email:* ${this.formData.email}\n*Phone:* ${this.formData.phone}\n*Service:* ${this.formData.serviceRequired}\n*Requirements:* ${this.formData.message}`
      );
      this.whatsappUrl = `https://wa.me/966570097287?text=${waText}`;

      // Open WhatsApp lead in a new tab
      window.open(this.whatsappUrl, '_blank');
    } catch (err) {
      console.error(err);
    } finally {
      this.isSubmitting = false;
    }
  }
}
