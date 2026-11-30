## MODIFIED Requirements

### Requirement: AI annotation of the whole page
The "Add Page Annotation" bar SHALL offer an "AI" button besides Tag, Comment and Semantic. It SHALL open the AI modal on the page, titled with the page title (the page URL when there is none), offering the annotation types comment, tag and semantic, with comment selected. Under the instructions field the modal SHALL tell the user that, to give the AI some context, the beginning of the page is sent along with the instructions (see "Text of the page"), without giving the limit in characters; the AI modal on a selection SHALL NOT show this notice. Highlight SHALL NOT be offered for a page. Without an active AI key the modal SHALL NOT open and the same warning as for a selection SHALL be shown, with its link to the AI settings.

#### Scenario: Opening the AI modal on the page
- **WHEN** a logged user with an active AI key clicks "AI" in the "Add Page Annotation" bar
- **THEN** the AI modal opens with the page title, the instructions field, the notice "To give the AI some context, the beginning of the page is sent along with your instructions." under it, and the types Comment, Tag and Semantic, with Comment selected

#### Scenario: No active AI key
- **WHEN** the user has no active AI key and clicks "AI" in the "Add Page Annotation" bar
- **THEN** the modal does not open and the warning toast points to the AI settings

#### Scenario: The selection modal is unchanged
- **WHEN** the AI modal is opened from the tooltip of a selection
- **THEN** it offers Comment, Highlight, Tag and Semantic, with Highlight selected
