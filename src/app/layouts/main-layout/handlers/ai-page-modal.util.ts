import { _t } from "@net7/core";
import { EditModalParams } from "src/app/types";
import { Annotation } from "src/communication";
import { PAGE_TEXT_LIMIT } from "./ai-page-context.util";

/** Annotation types the AI can propose for the whole page: a highlight is its passage. */
export const AI_PAGE_ANNOTATION_TYPES = ["comment", "tags", "semantic_annotation"];

/**
 * The AI modal on the page: titled with the page title (or URL), instructions,
 * a notice on how much page text is sent, and the page types.
 */
export const getAiPageModalParams = (pendingAnnotation: Annotation): EditModalParams => ({
  textQuote: pendingAnnotation.subject.pageTitle || pendingAnnotation.subject.pageContext,
  sections: [{
    id: "aiRequest",
    required: true,
    focus: true,
    options: {
      label: _t("editmodal#ai_label"),
      notice: _t("editmodal#ai_page_text_notice", {
        limit: PAGE_TEXT_LIMIT.toLocaleString("en-US"),
      }),
      annotationTypes: AI_PAGE_ANNOTATION_TYPES,
    },
  }],
});
