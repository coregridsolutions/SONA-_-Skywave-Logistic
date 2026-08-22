import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a 
      href="https://wa.me/966570097287" 
      target="_blank" 
      rel="noopener noreferrer" 
      class="whatsapp-float"
      aria-label="Chat with Skywave Logistics on WhatsApp (+966 57 009 7287)"
      title="Chat with Skywave Logistics (+966 57 009 7287)">
      <span class="pulse-ring"></span>
      <img src="/WhatsApp-Logo.svg" alt="Chat with Skywave Logistics on WhatsApp" class="whatsapp-icon-img">
      <span class="whatsapp-tooltip">Chat on WhatsApp (+966 57 009 7287)</span>
    </a>
  `,
  styles: [`
    .whatsapp-float {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background-color: #25D366;
      box-shadow: 0 6px 20px rgba(37, 211, 102, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      text-decoration: none;
    }
    .whatsapp-float:hover {
      transform: scale(1.08) translateY(-3px);
      box-shadow: 0 10px 28px rgba(37, 211, 102, 0.6);
    }
    .pulse-ring {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 2px solid #25D366;
      animation: wa-pulse 2s infinite;
      pointer-events: none;
    }
    @keyframes wa-pulse {
      0% { transform: scale(0.95); opacity: 0.8; }
      50% { transform: scale(1.35); opacity: 0; }
      100% { transform: scale(0.95); opacity: 0; }
    }
    .whatsapp-icon-img {
      width: 38px;
      height: 38px;
      z-index: 2;
      object-fit: contain;
    }
    .whatsapp-tooltip {
      position: absolute;
      right: 72px;
      top: 50%;
      transform: translateY(-50%);
      background: #0F2C42;
      color: #FFFFFF;
      padding: 0.5rem 0.95rem;
      border-radius: 8px;
      font-size: 0.8125rem;
      font-weight: 600;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease-in-out;
      box-shadow: 0 4px 16px rgba(15, 44, 66, 0.3);
      border: 1px solid rgba(112, 212, 75, 0.3);
    }
    .whatsapp-tooltip::after {
      content: '';
      position: absolute;
      right: -6px;
      top: 50%;
      transform: translateY(-50%);
      border-width: 6px 0 6px 6px;
      border-style: solid;
      border-color: transparent transparent transparent #0F2C42;
    }
    .whatsapp-float:hover .whatsapp-tooltip {
      opacity: 1;
    }

    @media (max-width: 768px) {
      .whatsapp-float {
        bottom: 18px;
        right: 18px;
        width: 54px;
        height: 54px;
      }
      .whatsapp-icon {
        width: 32px;
        height: 32px;
      }
      .whatsapp-tooltip {
        display: none;
      }
    }
  `]
})
export class WhatsappButtonComponent {}
