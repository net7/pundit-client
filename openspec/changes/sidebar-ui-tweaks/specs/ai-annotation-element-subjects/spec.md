## MODIFIED Requirements

### Requirement: AI annotations with element subjects read like hand-written ones
An AI semantic annotation with element-subject triples SHALL be previewed, saved and reopened exactly like an annotation saved from the edit modal: the preview card and the saved card SHALL show the triples about the passage without header and each run of triples with the same element subject under "Link ‹subject›"; "Save all" SHALL save the subjects as built; editing the saved annotation SHALL open the semantic section with the relations about the selection first and one subject block per run, and saving it unedited SHALL keep every subject.

#### Scenario: Preview of a mixed annotation
- **WHEN** the AI proposes the mixed annotation of "Mixed annotation"
- **THEN** its preview payload is `Linking` with the four triples and their subjects, and the card shows the fragment triple, then "Link Portia" with two triples, then "Link Bassanio" with one

#### Scenario: Save all keeps subjects
- **WHEN** the user clicks "Save all" with that preview
- **THEN** the saved payload holds the four triples with `subjectType` and `subject` as built

#### Scenario: Reopening the saved annotation
- **WHEN** the user edits the saved annotation's semantic relations and saves without changes
- **THEN** the edit modal shows the fragment triple among the relations about the selection, then the "Link Portia" and "Link Bassanio" blocks, and the saved content equals the stored one
