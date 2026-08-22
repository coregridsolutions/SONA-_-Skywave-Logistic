import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      class="scroll-top-btn"
      [class.visible]="isVisible"
      (click)="scrollToTop()"
      aria-label="Scroll back to top of page"
      title="Back to Top">
      <!-- Arrow up SVG icon -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  `,
  styles: [`
    .scroll-top-btn {
      position: fixed;
      bottom: 5.5rem;   /* sits above the WhatsApp button */
      right: 1.5rem;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, #1C2B5E 0%, #24577D 100%);
      border: 2px solid rgba(200, 151, 42, 0.7);
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(16, 42, 58, 0.35),
                  0 0 0 0 rgba(200, 151, 42, 0.4);
      z-index: 9998;
      /* Hidden by default */
      opacity: 0;
      visibility: hidden;
      transform: translateY(12px) scale(0.85);
      transition:
        opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        visibility 0.3s ease,
        transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
        box-shadow 0.25s ease,
        background 0.25s ease;
    }

    /* Visible state */
    .scroll-top-btn.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }

    /* Hover */
    .scroll-top-btn:hover {
      background: linear-gradient(135deg, #C8972A 0%, #E8B84B 100%);
      border-color: #C8972A;
      color: #1C2B5E;
      box-shadow: 0 6px 24px rgba(200, 151, 42, 0.45),
                  0 0 0 4px rgba(200, 151, 42, 0.15);
      transform: translateY(-3px) scale(1.05);
    }

    /* Active press */
    .scroll-top-btn:active {
      transform: translateY(0) scale(0.97);
    }

    .arrow-icon {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
    }

    /* Pulse ring animation */
    @keyframes softPulse {
      0%   { box-shadow: 0 4px 16px rgba(16, 42, 58, 0.35), 0 0 0 0 rgba(200, 151, 42, 0.45); }
      70%  { box-shadow: 0 4px 16px rgba(16, 42, 58, 0.35), 0 0 0 10px rgba(200, 151, 42, 0); }
      100% { box-shadow: 0 4px 16px rgba(16, 42, 58, 0.35), 0 0 0 0 rgba(200, 151, 42, 0); }
    }
    .scroll-top-btn.visible {
      animation: softPulse 3s ease-out 1s 1;
    }

    /* Mobile: slightly smaller and closer to corner */
    @media (max-width: 768px) {
      .scroll-top-btn {
        width: 44px;
        height: 44px;
        bottom: 5rem;
        right: 1rem;
      }
      .arrow-icon {
        width: 20px;
        height: 20px;
      }
    }
  `]
})
export class ScrollToTopComponent {
  isVisible = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isVisible = window.scrollY > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
