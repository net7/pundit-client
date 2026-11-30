## 1. Exclusive tabs

- [x] 1.1 `SidebarLayoutTabs.setPageAnnotations(show)`: no-op on same state, update `showPageAnnotations$`, emit `ShowPageAnnotations`/`HidePageAnnotations`
- [x] 1.2 `SidebarLayoutTabs.toggle(tab)`: open the tab and close the other two, or close it when already open
- [x] 1.3 `SidebarLayoutEH`: the three tab handlers delegate to `toggle`
- [x] 1.4 Specs: every pair of tabs, closing the active tab, no duplicate events

## 2. Add Page Annotation bar

- [x] 2.1 `sidebar-layout.html`: `pnd-sidebar__fullpage-add` bar, one button per type, instead of the dropdown
- [x] 2.2 `_sidebar.scss`: bar styles, fixed 50px height
- [x] 2.3 `sidebar-layout.ds.ts`: `labels.fullpage.options` as list of buttons; remove dropdown state; `en_US.ts` short labels
- [x] 2.4 `annotation-position.service.ts`: `TOP_MARGIN_FULLPAGE` 132
- [x] 2.5 `eslint.config.js`: i18n dictionaries out of `max-lines`
- [x] 2.6 Specs: button click emits `AnnotationNewFullPage` with its type

## 3. Header

- [x] 3.1 `svg-icon.html`: custom `full-page` icon (page with speech bubble)
- [x] 3.2 `sidebar-layout.html`: page annotations tab after notebooks and ontologies

## 4. Labels and notices

- [x] 4.1 `en_US.ts`: semantic subject label "Link" instead of "About" (edit modal and annotation cards)
- [x] 4.2 AI request section: optional `notice` under the instructions; the page modal passes "Only the first {limit} characters of the page text are sent to the AI." with `PAGE_TEXT_LIMIT`
- [x] 4.3 Specs: notice key in en_US and in the page modal params

## 5. PDF viewer sidebar

- [x] 5.1 `PdfService.onScroll`: move only the annotations container (not `pnd-maintenance-content`), no error without it
- [x] 5.2 Maintenance notice content fixed under the header
- [x] 5.3 Specs: `pdf.service.spec.ts`

## 6. Verification


- [x] 6.1 `npm test` and `npm run lint` green
- [ ] 6.2 Manual: tabs exclusive; header order and icon; bar buttons fit and create each type; first page annotation right below the bar
- [x] 6.3 Headless check of the PDF viewer: after a 2000px scroll the maintenance notice stays under the header
- [ ] 6.4 Manual: "Link" label on semantic cards and in the edit modal; page text notice in the AI modal on the page only
