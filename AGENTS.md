# AGENTS

## Project Stack

- Framework: Astro
- Styling: Tailwind CSS
- Component library: DaisyUI

## Implementation Rules

- Prefer Astro-native patterns for pages, layouts, routing, and components.
- Prefer Tailwind utilities and DaisyUI components over specialized custom CSS.
- Use native HTML elements first, then DaisyUI components, then Tailwind utilities. Custom CSS is a last resort.
- Do not add bespoke CSS for layout, spacing, buttons, forms, states, or navigation when Tailwind and DaisyUI can express the same thing.
- Keep custom CSS limited to genuinely global concerns, complex art direction, or effects that cannot be implemented reasonably with Astro, Tailwind, and DaisyUI.
- Reuse shared layouts and components before creating one-off structures.

## Accessibility Requirement

- Every page, component, and interaction MUST be WCAG compliant.
- Treat the public-sector WCAG requirements listed by UUtilsynet as mandatory baseline requirements for this project.
- If a design choice conflicts with accessibility, accessibility wins.
- Build for semantic HTML, keyboard access, visible focus, sufficient contrast, robust naming, responsive reflow, predictable behavior, and accessible forms by default.
- Interactive targets must be comfortably operable across keyboard, mouse, and touch.

## Mandatory WCAG Baseline

The project MUST follow these public-sector WCAG requirements from UUtilsynet. The summaries below are implementation guidance for this repo and do not replace the official wording.

### `1.1.1` Ikke-tekstlig innhold

All non-text content must have a text alternative that gives the same purpose or equivalent information. This includes images, icons, charts, controls, and other visual-only content.

Example: A profile photo can have `alt="Portrett av Jane Doe"`, while a purely decorative glow background should use empty alt text or be hidden from assistive technology.

### `1.2.1` Bare lyd og bare video (forhåndsinnspilt)

If content is only audio or only video, users need an alternative way to get the same information. The alternative can be text, or for silent video it can be text or audio that explains what happens.

Example: A podcast episode needs a text transcript, and a silent product demo video needs a nearby text description of each step.

### `1.2.2` Teksting (forhåndsinnspilt)

Pre-recorded video with audio must provide captions so spoken information and relevant sounds are available in text. Captions should reflect meaningful speech and important audio cues, not just a title or short summary.

Example: A launch video should caption dialogue like “Welcome to the new portfolio” and sounds like “music fades in” when relevant to understanding.

### `1.2.5` Synstolking (forhåndsinnspilt)

Pre-recorded video must include audio description when important visual information is not otherwise conveyed in the soundtrack. Users who cannot see the video should still understand critical actions, context, and visual changes.

Example: If a reel shows a designer selecting three prototypes on screen without saying it aloud, the audio description must explain that action.

### `1.3.1` Informasjon og relasjoner

Structure and meaning must be represented in code, not only visually. Headings, lists, labels, tables, grouped controls, and landmarks should be marked up semantically so assistive technology can understand the relationships.

Example: A section title should be an actual heading element, not a styled `div`, and a group of related radio buttons should use `fieldset` and `legend`.

### `1.3.2` Meningsfylt rekkefølge

Content must make sense in the order it is read by assistive technology or keyboard navigation. Visual rearrangement should not create a confusing reading or focus sequence.

Example: If a mobile layout visually moves a CTA above the intro text, the DOM order should still reflect the intended reading order.

### `1.3.3` Sensoriske egenskaper

Instructions cannot rely only on shape, size, position, sound, or color. Users must be able to understand directions without needing to perceive a specific sensory cue.

Example: Do not say “click the pink card on the right”; say “open the UX section card labeled UX.”

### `1.3.4` Visningsretning

Content should work in both portrait and landscape unless a specific orientation is essential. The interface must not break or hide functionality when the user rotates the device.

Example: A project gallery should still be readable in mobile landscape, not lock the page to portrait for no reason.

### `1.3.5` Identifiser formål med inndata

Common input fields should use programmatically identifiable purposes so browsers and assistive tools can support autofill and personalization. This applies to recognized data types like name, email, phone, and address fields.

Example: A contact form email field should be coded as `type="email"` and use the correct autocomplete token where relevant.

### `1.4.1` Bruk av farge

Color cannot be the only way information is communicated. Users who do not perceive color differences must still understand status, state, or instruction.

Example: An error field should not rely only on a red border; it also needs text like “Please enter a valid email address.”

### `1.4.2` Styring av lyd

If audio starts automatically and lasts long enough to interfere with use, users must be able to pause, stop, or control its volume. Unexpected sound should never trap or overwhelm users.

Example: An autoplay background soundtrack needs a visible pause or mute control immediately available.

### `1.4.3` Kontrast (minimum)

Regular text must have at least 4.5:1 contrast against its background, and large text must meet the lower large-text threshold. Visual style is not an excuse for low readability.

Example: Neon text on a dark background is fine only if the actual color pairing still passes contrast requirements.

### `1.4.4` Endring av tekststørrelse

Users must be able to resize text up to 200 percent without losing content or functionality. Layouts should adapt instead of clipping, overlapping, or hiding critical UI.

Example: If the user zooms text in the header, the navigation should wrap or restack rather than truncate labels.

### `1.4.5` Bilder av tekst

Use real text instead of embedding text inside images unless there is a legitimate exception. Real text is more readable, scalable, translatable, and accessible.

Example: A hero title should be HTML text with styling, not a flattened PNG that contains the words.

### `1.4.10` Dynamisk tilpasning (Reflow)

Content must reflow properly at high zoom and narrow widths without forcing two-dimensional scrolling in typical page content. Users should not have to pan both horizontally and vertically to read normal content.

Example: At 400 percent zoom on a desktop viewport, a case study should stack into one column instead of overflowing sideways.

### `1.4.11` Kontrast for ikke-tekstlig innhold

Essential interface components and meaningful graphics need at least 3:1 contrast against adjacent colors. This includes visible controls, focus indicators, and icons that convey information.

Example: A ghost button border, icon, or focus ring still needs enough contrast to be perceived on the background.

### `1.4.12` Tekstavstand

The page must remain usable when users override line height, paragraph spacing, letter spacing, and word spacing. Text should not overlap, clip, or disappear when reading preferences are increased.

Example: If custom styles increase letter spacing in body copy, cards should grow naturally instead of cutting off the last line.

### `1.4.13` Pekerfølsomt innhold eller innhold ved tastaturfokus

Hover and focus-triggered content must be dismissible, hoverable, and persistent enough to use. Users should not lose content just because they move the pointer slightly or switch to the keyboard.

Example: A dropdown menu should stay open while the user moves into it and should close in a controlled way, not vanish instantly.

### `2.1.1` Tastatur

All functionality must be available with a keyboard, not only with pointer input. If a user cannot use a mouse or touch, they still need full access to navigation, controls, and forms.

Example: The Portfolio dropdown must open, move between items, and activate links without requiring hover.

### `2.1.2` Ingen tastaturfelle

Users must be able to move focus into and out of every interactive area using standard keyboard commands. No widget or overlay may trap focus without a reliable way out.

Example: If a modal opens, `Tab` and `Shift+Tab` should work predictably and `Escape` should close it if that is the intended behavior.

### `2.1.4` Hurtigtaster som består av ett tegn

Single-character keyboard shortcuts can interfere with speech input and assistive technology, so they must be avoidable or remappable. If they exist, users need a way to turn them off or limit them to focused components.

Example: Pressing `p` should not unexpectedly trigger playback across the whole page unless the user explicitly enabled that shortcut.

### `2.2.1` Justerbar hastighet

If users face time limits, they need a way to turn off, extend, or adjust them unless a strict limit is essential. People with motor, cognitive, or reading differences may need more time.

Example: A session timeout warning should allow the user to extend the session before losing form progress.

### `2.2.2` Pause, stopp, skjul

Moving, blinking, scrolling, or auto-updating content that lasts more than briefly must be pausable, stoppable, or hideable. Motion should never compete with reading or control.

Example: An auto-advancing showcase banner needs visible pause controls or should avoid auto-rotation entirely.

### `2.3.1` Terskelverdi på maksimalt tre glimt

Content must not flash more than three times per second in a way that can trigger seizures. Visual effects should stay below hazardous thresholds even in stylized interfaces.

Example: A lightning animation can pulse, but it cannot strobe rapidly like an arcade effect.

### `2.4.1` Hoppe over blokker

Users need a way to bypass repeated content and move directly to the main content area. This is especially important for keyboard and screen-reader users who otherwise must tab through navigation on every page.

Example: Include a visible-on-focus “Skip to main content” link before the header.

### `2.4.2` Sidetitler

Each page needs a clear and useful title that identifies its topic or purpose. Titles should help users orient themselves when switching tabs or using assistive technology.

Example: Use “Portfolio | UX” instead of a generic title like “Page” or “SN Studio.”

### `2.4.3` Fokusrekkefølge

Keyboard focus must move in an order that preserves meaning and operability. Visual design should not create a focus path that feels random or backwards.

Example: Tabbing through a header should move logo, Om meg, Portfolio, then dropdown items in a logical sequence.

### `2.4.4` Formål med lenke (i kontekst)

The destination or function of each link must be clear from the link text or its context. Users should not have to guess what “Read more” or “Click here” means.

Example: “View UX case studies” is clearer than “Open” when several similar links appear on the same page.

### `2.4.5` Flere måter

Users should have more than one way to locate content unless the page is part of a narrow step-by-step process. Multiple navigation paths improve findability and reduce reliance on memory.

Example: A portfolio can provide top navigation, landing-page panels, and a sitemap-style footer or overview page.

### `2.4.6` Overskrifter og ledetekster

Headings and labels must describe the topic or purpose of the content they introduce. Vague wording makes scanning, navigation, and form completion harder.

Example: A contact field labeled “Email address” is better than a generic label like “Information.”

### `2.4.7` Synlig fokus

Keyboard focus must always be visibly clear. Users navigating without a pointer need to see exactly where they are on the page.

Example: Buttons and links should show a distinct focus ring that remains visible even on complex neon backgrounds.

### `2.5.1` Pekerbevegelser

Functions that depend on complex gestures must also work with simple pointer interactions. Users should not need path-based or multi-point gestures when a simpler alternative can be provided.

Example: A swipe-only carousel should also have buttons for previous and next.

### `2.5.2` Pekeravbrytelse

Users must be able to avoid accidental activation when using mouse, touch, or stylus. Actions should generally complete on up-event, allow cancellation, or provide undo where appropriate.

Example: A destructive action should not trigger the moment the pointer goes down on a button.

### `2.5.3` Ledetekst i navn

If a visible label exists, the accessible name should include that same wording so speech users can activate controls reliably. Mismatches between visible text and accessible name create confusion.

Example: If the button says “Portfolio,” the accessible name should include “Portfolio,” not only “Open navigation menu.”

### `2.5.4` Bevegelsesaktivering

Any function triggered by device motion or user movement must also be operable with regular controls and must be possible to disable. Motion-based activation cannot be the only path.

Example: If shaking a phone refreshes content, there should also be a refresh button.

### `3.1.1` Språk på siden

The main language of each page must be defined in code so assistive technologies can use the correct pronunciation rules. This is a basic but essential requirement for comprehension.

Example: Norwegian pages should use `lang="no"` or the correct language variant at the document level.

### `3.1.2` Språk på deler av innhold

Passages in a different language must be marked up so assistive technology can switch pronunciation and interpretation. This is especially important for quotes, labels, or interface text borrowed from another language.

Example: An English product term inside a Norwegian page can be wrapped with `lang="en"` when needed.

### `3.2.1` Fokus

Receiving focus must not trigger unexpected major changes in context. Users should be able to explore controls safely before committing to an action.

Example: Tabbing onto a menu button should not instantly navigate to another page.

### `3.2.2` Inndata

Changing a field value must not automatically cause major context changes unless users have been clearly informed. Inputs should behave predictably and give people a chance to review.

Example: Selecting an option in a dropdown should not immediately submit and redirect unless that behavior is expected and announced.

### `3.2.3` Konsekvent navigering

Repeated navigation must appear in a consistent order across pages. Users build orientation through repetition, so moving familiar controls around causes friction.

Example: If the header order is logo, Om meg, Portfolio on one page, it should stay that way on the others.

### `3.2.4` Konsekvent identifikasjon

Components that have the same function across pages should be presented and named consistently. Reusing familiar labels and patterns lowers cognitive load.

Example: If the home link is represented by the logo in one place, do not rename that same control “Start” elsewhere without a reason.

### `3.3.1` Identifikasjon av feil

When a form error is detected automatically, the user must be told what is wrong and where. Error reporting should be specific enough that people can act on it immediately.

Example: “Email address is missing @” is better than a generic banner that only says “Form contains errors.”

### `3.3.2` Ledetekster eller instruksjoner

Users need labels or instructions whenever input is required. People should not have to guess what a field expects or how to complete a task.

Example: A password field may need supporting guidance like required length or allowed characters.

### `3.3.3` Forslag ved feil

When possible, error handling should suggest how the user can fix the problem. Corrective guidance reduces frustration and repeated mistakes.

Example: If a date is invalid, show the expected format such as “Use DD.MM.YYYY.”

### `3.3.4` Forhindring av feil (juridiske feil, økonomiske feil, datafeil)

Important submissions involving legal, financial, or sensitive data need safeguards like review, confirmation, or reversal. Users must get a fair chance to catch mistakes before they cause harm.

Example: A checkout or contract form should include a review step before final submission.

### `4.1.1` Parsing (oppdeling)

Markup must be free from serious parsing errors that break accessibility support. Invalid structure can cause assistive technology to misread or ignore important content.

Example: Avoid duplicate IDs, broken nesting, or malformed attributes that confuse the accessibility tree.

### `4.1.2` Navn, rolle, verdi

Interactive components must expose an accessible name, role, and current value or state when relevant. Custom widgets are only acceptable if they behave like real controls for assistive technology.

Example: A disclosure button must expose whether it is expanded or collapsed, not only change visually.

### `4.1.3` Statusbeskjeder

Important updates should be announced to assistive technologies without forcing focus to move. Users need to know when something changed, succeeded, failed, or loaded.

Example: After submitting a contact form, a success message can be exposed through an ARIA live region so screen-reader users hear it immediately.

## Source

- Official reference used for the mandatory list and criterion titles: https://www.uutilsynet.no/wcag-standarden/wcag-standarden/86?f%5B0%5D=t2%3A129
- Official criterion pages used for verification and interpretation examples:
  - https://www.uutilsynet.no/wcag-standarden/111-ikke-tekstlig-innhold-niva/87
  - https://www.uutilsynet.no/wcag-standarden/121-bare-lyd-og-bare-video-forhandsinnspilt-niva/88
  - https://www.uutilsynet.no/wcag-standarden/125-synstolking-forhandsinnspilt-niva-aa/842
