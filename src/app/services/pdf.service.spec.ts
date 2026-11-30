import { PdfService } from './pdf.service';

describe('PdfService > onScroll', () => {
  let root: HTMLElement;

  const mount = (html: string) => {
    root = document.createElement('pnd-root');
    root.attachShadow({ mode: 'open' }).innerHTML = html;
    document.body.appendChild(root);
    return root.shadowRoot!;
  };

  afterEach(() => root?.remove());

  it('moves the sidebar annotations with the document', () => {
    const shadow = mount('<div class="pnd-sidebar__content"></div>');
    new PdfService().onScroll({ target: { scrollTop: 250 } });
    expect((shadow.querySelector('.pnd-sidebar__content') as HTMLElement).style.marginTop)
      .toBe('-250px');
  });

  it('leaves the maintenance notice where it is', () => {
    const shadow = mount('<div class="pnd-sidebar__content pnd-maintenance-content"></div>');
    expect(() => new PdfService().onScroll({ target: { scrollTop: 250 } })).not.toThrow();
    expect((shadow.querySelector('.pnd-sidebar__content') as HTMLElement).style.marginTop)
      .toBe('');
  });

  it('does nothing before Pundit is on the page', () => {
    expect(() => new PdfService().onScroll({ target: { scrollTop: 250 } })).not.toThrow();
  });
});
