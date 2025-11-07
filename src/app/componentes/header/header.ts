import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="orange-strip"></div>
    <div class="blue-strip"></div>
    <div class="header-logo">
      <a routerLink="/" class="logo-link">
        <img src="/logo.jpg" alt="Logo CFT" class="app-logo">
      </a>
    </div>
  `,
  styles: [`
    .orange-strip {
      position: fixed;
      top: 0;
      left: 0;
      width: 13cm;
      height: 3cm;
      background-color: #FF6600;
      z-index: 998; 
    }
    .blue-strip {
      position: fixed;
      top: 0;
      left: 13cm;
      width: 60cm;
      height: 3cm;
      background-color: #0066CC;
      z-index: 998;
    }
    .header-logo {
      position: fixed;
      top: 20px;
      left: 20px;
      z-index: 1000;
    }
    .logo-link {
      display: inline-block;
      transition: transform 0.2s ease;
      cursor: pointer;
    }
    .logo-link:hover {
      transform: scale(1.05);
    }
    .logo-link:active {
      transform: scale(0.95);
    }
    .app-logo {
      height: 60px;
      width: auto;
      border-radius: 5px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  `]
})
export class HeaderComponent { }