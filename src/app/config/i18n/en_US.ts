import maintenance from './en_US.maintenance';
import siteAccess from './en_US.site-access';

export default {
  // tooltip
  "tooltip#highlight": "Highlight",
  "tooltip#comment": "Comment",
  "tooltip#tag": "Tag",
  "tooltip#semantic": "Semantic annotation",
  "tooltip#aiRequest": "AI annotation",
  // comment modal
  "editmodal#label": "Your comment",
  "editmodal#notebook": "Save comment in notebook",
  "editmodal#notebook_create": "Create new notebook",
  "editmodal#cancel": "Cancel",
  "editmodal#save": "Save comment",
  "editmodal#save_tags": "Save tags",
  "editmodal#add_tag": "Add a tag",
  "editmodal#semantic_object_placeholder": "Add an object",
  "editmodal#semantic_label": "Semantic relations",
  "editmodal#semantic_add": "Add relation",
  "editmodal#semantic_remove": "Remove relation",
  "editmodal#semantic_clear": "Clear relation",
  "editmodal#save_semantic": "Save",
  "editmodal#semantic_predicate_filter": "Search a relation",
  "editmodal#semantic_predicate_hint": "Type to search the predicates of your ontologies",
  "editmodal#semantic_predicate_no_results": "No predicate found in your ontologies",
  "editmodal#semantic_predicate_total": "Type to search among {total} predicates",
  "editmodal#semantic_default_option": "Use \"{value}\" as",
  "editmodal#semantic_open_uri": "Open in a new tab",
  "editmodal#semantic_subject_label": "Link",
  "annotation#semantic_subject_about": "Link",
  "editmodal#semantic_subject_placeholder": "Search an entity or class, or type a URI",
  "editmodal#semantic_subject_hint": "Type to search the classes and entities of your ontologies, or type a URI",
  "editmodal#semantic_subject_no_results": "No class or entity found in your ontologies",
  "editmodal#semantic_subject_no_ontologies": "Select ontologies for classes or entities to use them as subjects",
  "editmodal#semantic_subject_add": "Add relations about an entity or class",
  "semantic#type_entity": "Entity",
  "semantic#type_class": "Class",
  "semantic#type_predicate": "Predicate",
  "semantic#type_literal": "Literal",
  "semantic#type_uri": "URI",
  "editmodal#ai_label": "Instructions for the AI",
  "editmodal#ai_generate": "Generate",
  "editmodal#ai_save_all": "Save all",
  "editmodal#ai_placeholder": "What should the AI do?",
  "editmodal#ai_page_text_notice": "To give the AI some context, the beginning of the page is sent along with your instructions.",
  "editmodal#ai_annotation_type": "Annotation type:",
  "editmodal#ai_type_comment": "Comment",
  "editmodal#ai_type_highlight": "Highlight",
  "editmodal#ai_type_tags": "Tag",
  "editmodal#ai_type_semantic": "Semantic",
  // delete modal
  "deletemodal#label": "Delete Annotation",
  "deletemodal#text":
    "Are you sure you want to delete this annotation? Please be aware that deleted annotations cannot be recovered.",
  "deletemodal#cancel": "Cancel",
  "deletemodal#ok": "Confirm",
  // pdf error modal
  "pdferrormodal#label": "PDF load error",
  "pdferrormodal#text":
    "To annotate a local file, you need to grant Pundit the access by turning on <b>Allow access to file URLs</b> in extension settings.",
  "pdferrormodal#cancel": "Cancel",
  "pdferrormodal#ok": "Go to setting",
  // login modal
  "loginmodal#verify_email_title": "Check your inbox",
  "loginmodal#verify_email_sent_to": "We sent a confirmation link to",
  "loginmodal#verify_email_open_link": "Open it to start using Pundit.",
  "loginmodal#verify_email_resend_action": "Send a new link",
  "loginmodal#verify_email_resend_sent": "We sent a new link to { email }.",
  "loginmodal#verify_email_resend_throttled":
    "We already sent a link to { email }: check your inbox, also the spam folder. You can ask for a new one in { minutes } { unit }.",
  "loginmodal#verify_email_resend_too_many_attempts": "Too many attempts: try again in a few minutes.",
  "loginmodal#verify_email_sign_out": "Sign out",
  "loginmodal#minute": "minute",
  "loginmodal#minutes": "minutes",
  // toast
  "toast#login_retry_action": "RETRY",
  "toast#login_warn_title": "Please log in or register",
  "toast#login_warn_text":
    "Log in or register to Pundit to save your annotations and see your private notebooks.",
  "toast#login_warn_action": "LOGIN",
  "toast#register_warn_action": "REGISTER",
  "toast#login_success_title": "Welcome to Pundit!",
  "toast#login_success_text":
    "You can now start browsing and creating annotations.",
  "toast#login_error_title": "Oops! Something went wrong",
  "toast#login_error_text":
    "There was a problem during login / registration, please try again later.",
  "toast#login_already_signed_in_text":
    "You are already signed in with another account. Sign out first.",
  "toast#working": "Working...",
  "toast#annotationsave_success_title": "Annotation saved",
  "toast#annotationsave_success_text":
    "Your new annotation was saved correctly.",
  "toast#annotationsave_error_title": "Oops! Something went wrong",
  "toast#annotationsave_error_text":
    "Pundit couldn't save your annotation, please try again later.",
  "toast#annotationdelete_success_title": "Annotation deleted",
  "toast#annotationdelete_success_text":
    "Your annotation was deleted correctly.",
  "toast#annotationdelete_error_title": "Oops! Something went wrong",
  "toast#annotationdelete_error_text":
    "Pundit couldn't delete your annotation, please try again later",
  "toast#annotationedit_success_title": "Annotation edited",
  "toast#annotationedit_success_text": "Your annotation was edited correctly.",
  "toast#annotationedit_error_title": "Oops! Something went wrong",
  "toast#annotationedit_error_text":
    "Pundit couldn't edit your annotation, please try again later.",
  "toast#notebookchange_success_title": "Notebook changed",
  "toast#notebookchange_success_text":
    "Your annotation has been transferred to the selected notebook.",
  "toast#notebookchange_error_title": "Oops! Something went wrong",
  "toast#notebookchange_error_text":
    "Pundit couldn't transfer your annotation, please try again later.",
  "toast#notebookedit_success_title": "Notebook edited",
  "toast#notebookedit_success_text": "Your notebook was correctly saved.",
  "toast#notebookedit_error_title": "Oops! Something went wrong",
  "toast#notebookedit_error_text":
    "Pundit couldn't edit your notebook, please try again later.",
  "toast#notebookchangecurrent_success_title": "Current notebook changed",
  "toast#notebookchangecurrent_success_text":
    "Your current notebook was changed correctly.",
  "toast#notebookchangecurrent_error_title": "Oops! Something went wrong",
  "toast#notebookchangecurrent_error_text":
    "Pundit couldn't change your current notebook, please try again later.",
  "toast#genericerror_title": "Sorry there was a problem",
  "toast#genericerror_text":
    "The system might be too busy, please try again later.",
  ...siteAccess,
  "toast#rootelementexists_title": "Pundit loaded!",
  "toast#rootelementexists_text":
    "There is a version of pundit already loaded on this website.",
  "toast#loadingdata_title": "Loading",
  "toast#loadingdata_text": "Loading your annotations...",
  "toast#annotation_reply_save_success_title": "Reply created",
  "toast#annotation_reply_save_success_text": "Your reply was correctly saved.",
  "toast#annotation_reply_edit_success_title": "Reply edited",
  "toast#annotation_reply_edit_success_text":
    "Your reply was edited correctly.",
  "toast#annotation_reply_save_error_title": "Oops! Something went wrong",
  "toast#annotation_reply_save_error_text":
    "Pundit couldn't save your reply, please try again later.",
  "toast#annotation_reply_edit_error_title": "Oops! Something went wrong",
  "toast#annotation_reply_edit_error_text":
    "Pundit couldn't edit your reply, please try again later.",
  "toast#annotation_reply_delete_success_title": "Reply deleted",
  "toast#annotation_reply_delete_success_text":
    "Your reply was deleted correctly.",
  "toast#annotation_reply_delete_error_title": "Oops! Something went wrong",
  "toast#annotation_reply_delete_error_text":
    "Pundit couldn't delete your reply, please try again later.",
  "toast#annotation_share_link_copied_title":
    "Annotation link copied to clipboard.",
  "toast#ai_no_results_title": "AI annotation",
  "toast#ai_no_results_text": "No results generated. Try a different prompt.",
  "toast#ai_error_title": "AI annotation failed",
  "toast#ai_unavailable_title": "AI annotation unavailable",
  "toast#ai_error_generic":
    "Something went wrong while generating AI annotations. Please try again.",
  "toast#ai_error_payload_too_large":
    "The selected text is too long for AI annotation. Select a shorter passage and try again.",
  "toast#ai_error_no_active_api_key":
    "No active AI API key found. Add one in your AI settings to use AI annotations.",
  "toast#ai_error_invalid_api_key":
    "Your AI provider rejected the API key. Check or replace the key in your AI settings.",
  "toast#ai_error_provider_quota_exceeded":
    "Your AI provider reports that the credit or quota of your key is used up. Top it up with the provider or choose another key in your AI settings.",
  "toast#ai_error_provider_rate_limited":
    "Too many AI requests right now. Wait a moment and try again.",
  "toast#ai_error_provider_timeout":
    "The AI model took too long to answer. Try again, possibly with a shorter selection.",
  "toast#ai_error_provider_unavailable":
    "The AI provider of your active key is no longer available. Edit the key or choose another one in your AI settings.",
  "toast#ai_error_provider_host_not_found":
    "The AI provider's host can't be found. Check the base URL of your key in your AI settings.",
  "toast#ai_error_provider_url_blocked":
    "Pundit can't reach the AI provider's address: it must be a public https URL. Check the base URL of your key in your AI settings.",
  "toast#ai_error_open_settings": "Open AI settings",
  "toast#ai_error_structured_output_unsupported":
    "The selected AI model can't generate structured annotations. Choose another model in your AI settings.",
  "toast#ai_error_model_unavailable":
    "The selected AI model isn't available or may have been retired. Check your AI settings.",
  "toast#ai_error_invalid_structured_output":
    "The AI model returned an unexpected response. Try again or choose another model in your AI settings.",
  "toast#ai_error_no_predicates":
    "Semantic AI annotations need predicates. Select an ontology for predicates in the Ontologies panel.",
  "toast#ai_error_no_elements":
    "Semantic AI annotations need classes or entities to link to. Select an ontology for classes or entities in the Ontologies panel.",
  "toast#ai_error_ontology_too_large":
    "The selected ontologies are too large for the AI model. Select fewer ontologies in the Ontologies panel and try again.",
  // annotation
  "annotation#changenotebook": "Change notebook",
  "annotation#addcomment": "Add comment",
  "annotation#editcomment": "Edit",
  "annotation#addsemantic": "Add semantic",
  "annotation#editsemantic": "Edit",
  "annotation#addtags": "Add tags",
  "annotation#edittags": "Edit tags",
  "annotation#delete": "Delete",
  "annotation#discard_preview_title": "Discard this suggestion: it will not be saved",
  "annotation#discard_triple_title": "Remove this triple from the suggestion",
  // share
  "share#twitter": "Twitter",
  "share#facebook": "Facebook",
  "share#linkedin": "Linkedin",
  "share#copy": "Copy Link",
  // social
  "social#reply": "Reply",
  "social#like": "Like",
  "social#dislike": "Dislike",
  "social#report": "Report",
  "social#endorse": "Endorse",
  "social#remove_action": "Remove { action }",
  "social#reply_save": "Reply",
  "social#reply_cancel": "Cancel",
  "social#reply_edit": "Edit",
  "social#reply_delete": "Delete",
  "social#reply_placeholder": "Reply to the annotation...",
  // userpopover
  "userpopover#notebooks": "Your Notebooks",
  "userpopover#report": "Report a problem or bug",
  "userpopover#hypothesisIsOn": "Hide Hypothes.is notes",
  "userpopover#hypothesisIsOff": "See Hypothes.is notes",
  "userpopover#logout": "Log Out",
  // notebookselector
  "notebookselector#cancel": "Cancel",
  "notebookselector#create": "Create",
  // notebook panel
  "notebookpanel#current": "Current notebook:",
  "notebookpanel#status": "Notebook status:",
  "notebookpanel#status_public": "Public",
  "notebookpanel#status_private": "Private",
  "notebookpanel#status_shared": "Share",
  "notebookpanel#status_public_description":
    "All annotations in the notebook can be seen by all Pundit's users",
  "notebookpanel#status_private_description":
    "All annotations in the notebook are visible only to you",
  "notebookpanel#status_shared_description": "with X people",
  "notebookpanel#changestatus": "Change status:",
  "notebookpanel#sharedsoon": "Shared notebooks will be available soon!",
  "notebookpanel#changecurrent": "Change current notebook:",
  "notebookpanel#comingsoon": "Coming soon!",
  "texteditor#bold": "Bold",
  "texteditor#italic": "Italic",
  "texteditor#underline": "Underline",
  "texteditor#strikethrough": "Strikethrough",
  "texteditor#ul": "Unordered list",
  "texteditor#ol": "Ordered list",
  "texteditor#link": "Add Link",
  "texteditor#link_save": "Save",
  "texteditor#link_cancel": "Cancel",
  "texteditor#link_label": "Enter link:",
  "texteditor#link_placeholder": "https://",
  // fullpage annotations
  "fullpage#add": "Add Page Annotation",
  "fullpage#label": "Page Annotation",
  "fullpage#semantic": "Semantic",
  "fullpage#ai": "AI",
  "sidebaractions#fullpage_show": "Show full page annotations",
  "sidebaractions#fullpage_hide": "Hide full page annotations",
  "sidebaractions#notebookpanel_show": "Open notebook settings",
  "sidebaractions#notebookpanel_hide": "Close notebook settings",
  "sidebaractions#ontologiespanel_show": "Open ontologies settings",
  "sidebaractions#ontologiespanel_hide": "Close ontologies settings",
  "sidebaractions#notifications_show": "View user notifications",
  "sidebaractions#collapse": "Close sidebar",
  // notebook share
  "notebookshare#modal_title": "Share notebook: {label}",
  "notebookshare#list_title": "People with access",
  "notebookshare#modal_text":
    "Users you share the notebook with can write annotations in it and view the annotations even if the notebook is private. Search users by their email.",
  "notebookshare#modal_ok": "Done",
  "notebookshare#modal_cancel": "Cancel",
  "notebookshare#modal_input_placeholder": "Add people",
  "notebookshare#modal_confirm_ok": "Invite to notebook",
  "notebookshare#modal_confirm_text":
    "Invite { username } to your notebook. The user will be able to add annotations to the notebook and see all annotations.",
  "notebookshare#role_owner": "Owner",
  "notebookshare#role_editor": "Editor",
  "notebookshare#status_pending": "Pending invitation",
  "notebookshare#status_joined": "Joined",
  "notebookshare#status_removed": "Removed",
  "notebookshare#action_delete_invite": "Revoke access",
  "notebookshare#action_resend_invite": "Resend invite email",
  "notebookshare#action_remove": "Remove from notebook",
  "notebookshare#action_restore": "Restore",
  "notebookshare#action_read": "Can view",
  "notebookshare#action_write": "Can edit",
  "notebookpanel#share_title": "Share notebook",
  "notebookpanel#button_label": "Share",
  "notebookpanel#share_description":
    "Invite Pundit users to your notebook and allow them to add annotations.",
  // ontologies panel
  "ontologiespanel#title": "Ontologies",
  "ontologiespanel#description":
    "Select the ontologies you want to use as objects and predicates for your semantic annotations",
  "ontologiespanel#types": "Types",
  "ontologiespanel#saving": "Saving…",
  "ontologiespanel#list_title": "Available ontologies",
  "ontologiespanel#shared_badge": "Built-in",
  "ontologiespanel#shared_title": "Provided by Pundit to every user: it cannot be edited or deleted",
  "ontologiespanel#own_empty": "You haven't imported any ontology yet.",
  "ontologiespanel#import_title": "Import ontologies",
  "ontologiespanel#import": "Import an ontology",
  "ontologiespanel#import_description":
    "Import your ontologies to use their predicates, classes and entities in your semantic annotations.",
  "ontologiespanel#use_entity": "Use entities from {ontology}",
  "ontologiespanel#use_class": "Use classes from {ontology}",
  "ontologiespanel#use_predicate": "Use predicates from {ontology}",
  "ontologiespanel#no_entity": "No entities in this ontology",
  "ontologiespanel#no_class": "No classes in this ontology",
  "ontologiespanel#no_predicate": "No predicates in this ontology",
  "ontologiespanel#error": "Your ontologies could not be loaded, please try again later.",
  "toast#ontologies_no_predicates_title": "No predicates selected",
  "toast#ontologies_no_predicates_text":
    "Select an ontology for predicates in the Ontologies panel, or import your own.",
  "toast#ontologies_no_predicates_action": "Select ontologies",
  "toast#ontologies_save_error_title": "Oops! Something went wrong",
  "toast#ontologies_save_error_text": "Pundit couldn't save your ontologies, please try again later.",
  ...maintenance,
};
