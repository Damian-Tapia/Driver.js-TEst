import { Component, ViewEncapsulation, inject } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent {
  private platformId = inject(PLATFORM_ID);
  private doc = inject(DOCUMENT);

  async startTour() {
    if (!isPlatformBrowser(this.platformId)) return;
    const { default: introJs } = await import('intro.js');
    const intro = introJs();

    intro
      .setOptions({
        steps: [
          { intro: '👋 Bienvenido a la demo del tour.' },
          { element: '#search', intro: 'Aquí puedes <b>buscar</b> contenido.', position: 'bottom' },
          { element: '#cta', intro: 'Este botón inicia el tour.', position: 'right' },
          { element: '#card', intro: 'Tarjeta con info importante.', position: 'left' }
        ],
        showProgress: true,
        showBullets: false,
        exitOnOverlayClick: false,
        nextLabel: 'Siguiente',
        prevLabel: 'Atrás',
        doneLabel: 'Listo',
        tooltipClass: 'tour-tooltip-yellow',
        highlightClass: 'tour-highlight'
      })
      .oncomplete(() => {
        intro.exit(true);
      })
      .onexit(() => {
        this.doc.querySelectorAll('.introjs-overlay, .introjs-helperLayer, .introjs-tooltip')
          .forEach(el => el.remove());
      })
      .start();
  }
}
