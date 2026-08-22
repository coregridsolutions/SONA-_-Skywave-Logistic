import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfigService } from '../../services/config.service';

@Component({
  selector: 'app-saudi-map',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section saudi-map-section bg-animated-map-grid">
      <div class="section-ambient-glow section-ambient-glow-emerald"></div>
      <div class="container">
        <div class="grid-2 map-grid">
          <div class="map-text">
            <span class="badge badge-accent">Geographic Positioning</span>
            <h2>Logistics Solutions Across Saudi Arabia</h2>
            <p class="lead-text">
              SONA – Skywave Logistic Service provides professionally managed transportation, customs clearance, and fulfillment solutions designed to support modern commercial operations throughout the Kingdom of Saudi Arabia.
            </p>
            
            <div class="pillars-list">
              <div class="pillar-item">
                <div class="pillar-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4>Kingdom-Wide Logistics Scope</h4>
                  <p>Coordinated transportation network connecting commercial hubs across Saudi Arabia.</p>
                </div>
              </div>

              <div class="pillar-item">
                <div class="pillar-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="1" y="3" width="15" height="13"/>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                </div>
                <div>
                  <h4>Quality Managed Fleet</h4>
                  <p>Commercial trucks and specialized transport vehicles equipped for B2B cargo demands.</p>
                </div>
              </div>

              <div class="pillar-item">
                <div class="pillar-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div>
                  <h4>CITC & Commercial Compliance</h4>
                  <p>Operating under Commercial Registration No. {{ config.config.commercialRegistration }} with strict adherence to Saudi transport & customs standards.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Stylized Map Graphic Vector Container -->
          <div class="map-graphic-box">
            <div class="map-header-badge">Saudi Arabia Operating Scope</div>
            <svg viewBox="0 0 500 400" class="saudi-map-svg" aria-label="Vector map representation of Saudi Arabia logistics network">
              <!-- Background Grid Lines -->
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#24577D" stroke-width="0.5" stroke-opacity="0.2"/>
                </pattern>
                <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#174765" />
                  <stop offset="100%" stop-color="#24577D" />
                </linearGradient>
              </defs>

              <rect width="500" height="400" fill="url(#grid)" rx="16"/>

              <!-- Simplified Stylized Saudi Map Polygon -->
              <path d="M 120 100 L 220 70 L 340 110 L 440 210 L 400 320 L 260 350 L 160 300 L 100 220 Z" 
                    fill="url(#mapGrad)" 
                    stroke="#A9D1EA" 
                    stroke-width="2" 
                    stroke-dasharray="4 4"/>

              <!-- Key Regional Nodes -->
              <!-- Central Node (Riyadh Hub) -->
              <g transform="translate(270, 210)">
                <circle class="radar-circle" r="16" fill="#70D44B" fill-opacity="0.35"/>
                <circle r="16" fill="#70D44B" fill-opacity="0.25"/>
                <circle r="8" fill="#70D44B"/>
                <circle r="3" fill="#174765"/>
                <text x="14" y="5" fill="#FFFFFF" font-family="var(--font-heading)" font-size="12" font-weight="700">Riyadh Hub (HQ)</text>
              </g>

              <!-- Western Region Node -->
              <g transform="translate(170, 230)">
                <circle class="radar-circle-blue" r="12" fill="#A9D1EA" fill-opacity="0.4"/>
                <circle r="12" fill="#A9D1EA" fill-opacity="0.3"/>
                <circle r="6" fill="#A9D1EA"/>
                <text x="-95" y="4" fill="#A9D1EA" font-family="var(--font-heading)" font-size="11" font-weight="600">Western Hub (Jeddah)</text>
              </g>

              <!-- Eastern Region Node -->
              <g transform="translate(370, 190)">
                <circle class="radar-circle-blue" r="12" fill="#A9D1EA" fill-opacity="0.4"/>
                <circle r="12" fill="#A9D1EA" fill-opacity="0.3"/>
                <circle r="6" fill="#A9D1EA"/>
                <text x="12" y="4" fill="#A9D1EA" font-family="var(--font-heading)" font-size="11" font-weight="600">Eastern Hub (Dammam)</text>
              </g>

              <!-- Flowing Animated Route Lines -->
              <path d="M 170 230 Q 220 200 270 210 T 370 190" fill="none" stroke="#70D44B" stroke-width="2.5" class="route-line"/>

              <!-- Watermark Text -->
              <text x="250" y="380" text-anchor="middle" fill="#A9D1EA" font-family="var(--font-heading)" font-size="12" font-weight="600" letter-spacing="1">
                OPERATING ACROSS SAUDI ARABIA
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .saudi-map-section {
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
    }
    .map-grid {
      align-items: center;
    }
    .map-text h2 {
      margin: 0.75rem 0 1rem 0;
    }
    .lead-text {
      font-size: 1.05rem;
      color: var(--color-text-muted);
      margin-bottom: 2rem;
    }
    .pillars-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .pillar-item {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: transform 0.3s ease;
    }
    .pillar-item:hover {
      transform: translateX(6px);
    }
    .pillar-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--color-sky-tint);
      color: var(--color-primary-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all 0.3s ease;
    }
    .pillar-item:hover .pillar-icon {
      background: var(--color-primary-dark);
      color: var(--color-accent);
      transform: scale(1.08);
    }
    .pillar-item h4 {
      font-size: 1.05rem;
      margin-bottom: 0.25rem;
    }
    .pillar-item p {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }

    .map-graphic-box {
      background: var(--color-primary-dark);
      border-radius: var(--radius-xl);
      padding: 1.5rem;
      box-shadow: var(--shadow-lg);
      position: relative;
      overflow: hidden;
    }
    .map-header-badge {
      display: inline-block;
      background: rgba(112, 212, 75, 0.15);
      border: 1px solid rgba(112, 212, 75, 0.4);
      color: var(--color-accent);
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .saudi-map-svg {
      width: 100%;
      height: auto;
      display: block;
    }

    /* Flowing route line animation */
    .route-line {
      stroke-dasharray: 8 6;
      animation: routeFlow 12s linear infinite;
    }
    @keyframes routeFlow {
      from { stroke-dashoffset: 140; }
      to { stroke-dashoffset: 0; }
    }

    /* Radar pulsing circles on nodes */
    .radar-circle {
      animation: radarPulse 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite;
      transform-origin: center;
    }
    .radar-circle-blue {
      animation: radarPulse 3s cubic-bezier(0.25, 1, 0.5, 1) 0.8s infinite;
      transform-origin: center;
    }
    @keyframes radarPulse {
      0% {
        r: 6;
        opacity: 0.9;
      }
      70% {
        r: 24;
        opacity: 0.15;
      }
      100% {
        r: 28;
        opacity: 0;
      }
    }
  `]
})
export class SaudiMapComponent {
  constructor(public config: ConfigService) {}
}
