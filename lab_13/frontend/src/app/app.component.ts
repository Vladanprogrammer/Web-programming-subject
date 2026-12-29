import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink],
  template: `
    <nav><a routerLink="/sensors"><svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><path stroke="#6de7ca" stroke-width="3.3" stroke-linecap="round" d="M3 13v4m7-10v16m7-20v24m7-18v12m7-9v6"/></svg><span>Акустична варта</span></a>
      <span class="tag">КН-42 &nbsp; / &nbsp; Владислав Шершун</span></nav>
    <main><router-outlet /></main>
    <footer>Веб-програмування · Лабораторна робота №13</footer>
  `,
  styles: [`
    nav { background:#102c41; color:#fff; display:flex; align-items:center;
      justify-content:space-between; gap:12px; padding:14px max(24px,calc((100% - 1232px)/2)); }
    nav a { display:flex;align-items:center; font-weight:750; text-decoration:none; white-space:nowrap; }
    nav a span { margin-left:12px; font-weight:650; font-size:19px; }
    .tag { color:#c3d6e4; font-size:12px; text-align:right; }
    footer { text-align:center; padding:22px; color:#62788a; font-size:12px; }
    @media(max-width:600px) { nav { padding:12px; } .tag { display:none; } }
  `]
})
export class AppComponent {}
