import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface BreadcrumbItem {
  label: string;
  url?: string;
}

@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="breadcrumb-nav" aria-label="Breadcrumb navigation">
      <div class="container">
        <ol class="breadcrumb-list" itemscope itemtype="https://schema.org/BreadcrumbList">
          <li 
            class="breadcrumb-item" 
            *ngFor="let item of items; let i = index; let last = last"
            itemprop="itemListElement" 
            itemscope 
            itemtype="https://schema.org/ListItem">
            
            <a *ngIf="!last && item.url" [routerLink]="item.url" itemprop="item">
              <span itemprop="name">{{ item.label }}</span>
            </a>
            <span *ngIf="last" class="active" itemprop="name" aria-current="page">{{ item.label }}</span>
            <span *ngIf="!last" class="breadcrumb-separator" aria-hidden="true">&rsaquo;</span>
            
            <meta itemprop="position" [content]="i + 1" />
          </li>
        </ol>
      </div>
    </nav>
  `
})
export class BreadcrumbsComponent {
  @Input() items: BreadcrumbItem[] = [];
}
