import { Injectable } from '@angular/core';
import {
  from, fromEvent, Observable, ReplaySubject, Subject, of
} from 'rxjs';
import {
  debounceTime, filter, first, switchMap
} from 'rxjs/operators';
import { PDFViewerApplication as PDFViewerApp } from '@net7/annotator';
import { PdfViewerEvents } from '../event-types';

const PDF_DOCUMENT_CONTAINER_ID = 'viewer';

const PDF_SCROLL_CONTAINER_ID = 'viewerContainer';

const PDF_BODY_CLASS = 'pnd-document-is-pdf';

const PDF_VIEWER_TOOLBAR_HEIGHT = 32;

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  private pdfApp: PDFViewerApp;

  // PDF through proxy to work around CORS restrictions
  private documentUrl!: string;

  private originalUrl!: string;

  private allowedEvents: PdfViewerEvents[] = [
    PdfViewerEvents.PageRendered,
    PdfViewerEvents.PageChanging,
    PdfViewerEvents.Resize,
    PdfViewerEvents.ZoomIn,
    PdfViewerEvents.ZoomOut,
    PdfViewerEvents.ZoomReset,
    PdfViewerEvents.TextLayerRendered,
  ];

  public events$: Subject<{
    type: PdfViewerEvents;
    payload?: any;
  }> = new Subject();

  public loaded$: ReplaySubject<void> = new ReplaySubject();

  /** Emits once when the document cannot be loaded; late subscribers get it too. */
  public failed$: ReplaySubject<void> = new ReplaySubject(1);

  public error$: Subject<{
    type: string;
    payload: PDFViewerApp;
  }> = new Subject();

  constructor() {
    this.pdfApp = (window as any).PDFViewerApplication;
    if (this.pdfApp) {
      // set urls
      const urlParams = new URLSearchParams(window.location.search);
      const source = urlParams.get('source');
      // originalUrl = documento reale (identità/annotazioni). documentUrl = da
      // dove pdfjs scarica i byte: nel viewer web i PDF http/cross-origin
      // arrivano via 'fetchUrl' (proxy same-origin fornito dal server), che
      // aggira mixed-content e CORS. Nell'estensione 'fetchUrl' è assente e si
      // scarica direttamente dal contesto privilegiato.
      const fetchUrl = urlParams.get('fetchUrl');
      this.originalUrl = source || '/no-pdf-file.pdf';
      this.documentUrl = fetchUrl || this.originalUrl;
      // add body class
      document.body.classList.add(PDF_BODY_CLASS);
      // pdf app init: nel viewer web standalone viewer.js gira a
      // DOMContentLoaded, prima che Angular istanzi questo servizio, quindi
      // l'evento 'webviewerloaded' può essere già scattato. Se initializedPromise
      // è già disponibile procedi subito, altrimenti attendi l'evento.
      const onViewerLoaded = () => {
        from(this.pdfApp.initializedPromise).pipe(
          first(),
        ).subscribe(() => {
          this.load();
          this.listenPdfViewer();
          this.listenScroll();
        });
      };
      if ((this.pdfApp as { initializedPromise?: Promise<void> }).initializedPromise) {
        onViewerLoaded();
      } else {
        document.addEventListener('webviewerloaded', onViewerLoaded);
      }
    }
  }

  isActive = () => !!this.pdfApp;

  getDocumentContainer = (): HTMLElement => document.getElementById(PDF_DOCUMENT_CONTAINER_ID)!;

  getScrollContainer = (): HTMLElement => document.getElementById(PDF_SCROLL_CONTAINER_ID)!;

  getViewerToolbarHeight = () => PDF_VIEWER_TOOLBAR_HEIGHT;

  getOriginalUrl = () => this.originalUrl;

  getFingerprint(): string {
    const { pdfDocument } = this.pdfApp;
    if (Array.isArray(pdfDocument.fingerprints)) {
      return pdfDocument.fingerprints[0]!;
    }
    return pdfDocument.fingerprint;
  }

  getTitle$(): Observable<string> {
    const { pdfDocument } = this.pdfApp;
    return from(pdfDocument.getMetadata()).pipe(
      switchMap(({ info }) => of(info.Title || this.getFileNameFromUrl()))
    );
  }

  private async load() {
    (window as any).PDFViewerApplicationOptions.set('defaultUrl', '');
    try {
      await this.pdfApp.open({
        url: this.documentUrl,
        originalUrl: this.originalUrl,
      });
    } catch (err: any) {
      this.failed$.next();
      this.error$.next({
        type: err.name,
        payload: this.pdfApp
      });
      console.warn('PDF open() error', err);
    }
  }

  private listenPdfViewer() {
    // pdf viewer events
    this.allowedEvents.forEach((type: PdfViewerEvents) => {
      this.pdfApp.eventBus.on(type, () => {
        this.events$.next({ type });
      });
    });

    this.events$.pipe(
      filter(({ type }) => type === PdfViewerEvents.PageRendered),
      first()
    ).subscribe(() => {
      this.loaded$.next();
    });
  }

  private listenScroll() {
    const scrollContainer = this.getScrollContainer();
    if (scrollContainer) {
      fromEvent(scrollContainer, 'scroll').pipe(
        debounceTime(1) // symbolic delay
      ).subscribe(this.onScroll);
    }
  }

  private getFileNameFromUrl() {
    const parsed = new URL(this.originalUrl);
    const pathSegments = parsed.pathname.split('/');
    return pathSegments[pathSegments.length - 1];
  }

  /**
   * Moves the sidebar annotations with the document. The maintenance notice
   * reuses the sidebar classes but does not follow the document: it is left
   * where it is (and there is no annotations container while it is shown).
   */
  onScroll({ target }: { target: any }) {
    const shadowRoot = document.getElementsByTagName('pnd-root')[0]?.shadowRoot;
    const sidebarAnnotationsContainer = shadowRoot?.querySelector(
      '.pnd-sidebar__content:not(.pnd-maintenance-content)'
    ) as HTMLElement | null;
    if (!sidebarAnnotationsContainer) {
      return;
    }
    const { scrollTop } = target;
    sidebarAnnotationsContainer.style.marginTop = `${-scrollTop}px`;
  }

  destroy() {
    // remove pdf events
    this.allowedEvents.forEach((type: PdfViewerEvents) => {
      this.pdfApp.eventBus.off(type, (e) => {
        // do nothing
        console.warn('pdf service destroy----------------------------->', e);
      });
    });

    // remove scroll event
    const scrollContainer = this.getScrollContainer();
    if (scrollContainer) {
      scrollContainer.removeEventListener('scroll', this.onScroll);
    }
  }
}
