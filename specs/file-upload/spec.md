# File Upload

- Figma: Grow - DS → page File upload → "File upload / Prompt" `194:1757` (State Rest dotted / Rest / Hover) and "File upload / Upload State" `194:1768` (Uploaded / Error)
- Status: ready
- Behaviour: built from scratch (Reka has no primitive for this)

## Purpose
Lets people pick or drop files, checks type and size, and lists the files with their state. The component does not send anything: the app uploads and then updates `files`.

## Anatomy
1. Dropzone: dashed border, icon (40px), title, description
2. File rows: icon box, name, size or message, remove button

## Properties
| Prop | Values | Default | Notes |
|---|---|---|---|
| `files` | `{ id, name, size?, status?, message? }[]` | `[]` | `status` `uploaded` (default) or `error` |
| `accept` | string | – | `.pdf,image/*`; Vue only |
| `multiple` | boolean | true | Vue only |
| `maxSize` | bytes | – | Vue only |
| `disabled` | boolean | false | |
| `title`, `description` | string | `Drop files or browse`, – | |
| `removeLabel`, `formatSize` | function | English | |

Slot `icon`. Events `select` (valid `File[]`), `reject` (`{ file, reason: 'type' | 'size' }[]`), `remove` (id). Figma `Show Description`, `Show Leading Icon`, `Leading Icon` = optional `description` and the `icon` slot.
Flutter: no picker or drop target is built in (it would add a package). `onBrowse` runs on tap; the app opens its picker, then updates `files`.

## States
Dropzone: rest · hover · drag-over (solid brand border, selected background) · focus-visible · disabled. Row: uploaded · error.
Figma `Rest` and `Rest - Dotted`: the library shows the dashed one only; a plain border is not built (ask design which is the default).

## Tokens
`--g-file-upload-dropzone-{padding (16), gap (12), radius (6), border-width (1), width (388, max), icon-size (40), text-gap (4)}`, `--g-file-upload-file-{gap (12), icon-box (32), icon-box-padding (4), icon-box-radius (24), list-gap (24)}`.
**Assumptions (not in Figma):** the whole zone is the click target; drag-over look; rows have a 1px `border-subtle` border and 12px padding (from the library demo), red border on error; row size text 12px secondary; the upload arrow and file icons are inline SVG; no progress bar, no "uploading" state, no image preview.
**Not built:** progress and an uploading state (Figma has only Uploaded and Error).

## Accessibility (WCAG 2.2 AA)
- The zone is a `<label>` around a visually hidden `<input type="file">`, so it is a real, focusable control; the focus ring shows on the zone.
- Rejected or failed files must be told in text (`message`), not by colour alone: the error row shows its message.
- The remove button is named "Remove {file}" (`removeLabel`).
- Contrast: new pairs for the file icons; drag / hover backgrounds use the text pairs added for Combobox.
- Announce results to screen readers in your app (for example with a Snackbar) after `select` / `reject`.

## Examples
```vue
<GFileUpload :files="files" accept=".pdf,image/*" :max-size="10 * 1024 * 1024" description="PDF or image, up to 10 MB"
  @select="upload" @reject="showErrors" @remove="removeFile" />
```
```dart
GrowFileUpload(files: files, description: 'PDF, up to 10 MB', onBrowse: pickFiles, onRemove: removeFile);
```
