# Changelog

Format (see [Changelog format](#changelog-format)): Title + Version → Summary → Breaking Changes → Added → Updated → Removed → Quality of Life (QoL).
Newest version first. Items not verified against Figma are prefixed with **[Provisional]**.

## v1.9.0 — Pagination Controller / Counter / align, Card AvatarFooter and Solid Selected, Modal and Drawer props

### Summary

Reworks Pagination (560px `pages`, wrapping `lines` / `numbers`, `align`, `Controller` container, `counter`), renames the Card `footerStart` to `avatarFooter` and re-tokens Solid / Selected, and rebuilds the Modal and Drawer prop surface (`type` select, `false` defaults and `setObject` buttons). The Pagination, Modal and Drawer changes follow the request; the Figma nodes read today still show the previous structure.

### Breaking Changes

In **Card** (web + native), on **`footerStart`**, updated the prop name to `avatarFooter`, so callers must rename it.

In **Modal** (web + native), on **`primaryLabel`, `onPrimary`, `secondaryLabel` and `onSecondary`**, removed the props in favour of the `buttonPrimary` / `buttonSecondary` objects (`{ label, onClick, … }`), so callers must migrate; the footer no longer renders default "Cancel" / "Confirm" buttons.

In **Modal** (web + native), on **`header` and `footer`**, updated the defaults from `true` to `false`, so callers must pass `header` / `footer` to keep them visible.

In **Drawer** (web), on **`primaryLabel`, `onPrimary`, `secondaryLabel`, `onSecondary` and `headerActions`**, removed the props in favour of `buttonPrimary`, `buttonSecondary`, `buttonExtra` and `buttonSelect`.

In **Drawer** (web), on **`closable`**, updated the prop to `buttonClosable` with default `false`.

In **Drawer** (web), on **`header` and `footer`**, updated the defaults from `true` to `false`; `badge` now takes an object (`{ label, … }`), `loader` takes `false | true | { active }` and `onBack` only renders with `buttonBack`.

### Added

- In **Pagination** (web + native), on **`align`**, added the prop (`left` · `center` · `right`, default `left`) that places the Pagination in its parent.
- In **Pagination** (web + native), on **Counter**, added the `counter` string prop, rendered only when a value is given (default `false`).
- In **Pagination** (web + native), on **Controller**, added the `controller` boolean container (default `true`) that wraps Visualization and Counter at 100% width with the content aligned left.
- In **Pagination** (web + native), on **Visualization**, added the `visualization` boolean for the `pages` variant (default `true`).
- In **Modal** (web + native), on **`type`**, added the select (`sm` · `md` · `lg`, default `sm`); `size` stays as a deprecated alias.
- In **Modal** (web + native), on **`buttonPrimary` and `buttonSecondary`**, added the `setObject` props (default `false`) that take ButtonCTA props plus `label`.
- In **Drawer** (web), on **`type`**, added the select (`sm` · `md` · `lg`, default `sm`); `size` stays as a deprecated alias.
- In **Drawer** (web), on **header, content and footer**, added `buttonBack`, `buttonClosable`, `badge`, `buttonExtra`, `buttonSelect`, `tabs`, `loader`, `buttonPrimary` and `buttonSecondary` (all default `false`).
- In **Storybook**, on **Pagination, Card, Modal and Drawer**, added the Aligned, WithCounter, WithIconAndLabel, SolidSelected, Bare and WithActions stories.

### Updated

- In **Pagination** (web + native), on **variant=pages**, updated the default width to 560px (`w-x70`).
- In **Pagination** (web + native), on **variant=lines and variant=numbers**, updated the width to wrap its content.
- In **Pagination** (web + native), on **variant=lines and variant=numbers**, updated Visualization to be always drawn (no toggle).
- In **Card** (web + native), on **Solid / Selected**, updated the footer rule to `Opacity/Inverse/Subtle` on the white alphas (`alpha-neutral-subtle`) and the header ButtonIcons to the `inverse` variant, following sample `54880:10691`.
- In **Card** (web + native), on **`leadingIcon` and `bottomLabel`**, updated the defaults to `false` (not rendered).
- In **Modal** (web + native), on **`leadingIcon`, `title` and `description`**, updated the defaults to `false` (not rendered).
- In **Drawer** (web), on **`leadingIcon`, `title` and `description`**, updated the defaults to `false` (not rendered).
- **[Provisional]** In **Pagination** (web + native), on **align and Controller**, the interpretation (`align` positions the component in its parent; Controller is `flex-1` between the buttons) is from the request; the Figma node `2320:1211` still shows the previous structure.
- **[Provisional]** In **Modal and Drawer** (web), on **`type`**, Figma still names the property `Size`; `type` was added from the request.
- **[Provisional]** In **Card** (web + native), on **Solid / Selected**, the ButtonLink, ChipsSelect and footer ButtonCTA (Inverse Solid) are slot content; only the header ButtonIcons are switched to `inverse` by the component.
- **[Provisional]** In **Drawer** (web), on **`tabs`**, the prop stays a node (the Figma Tabs instance).

### Removed

- In **Card** (web + native), on **`footerStart`**, removed the prop name (see Breaking Changes).
- In **Modal** (web + native), on **footer labels**, removed the `primaryLabel`, `onPrimary`, `secondaryLabel` and `onSecondary` props.
- In **Drawer** (web), on **header**, removed the `headerActions`, `closable`, `primaryLabel`, `onPrimary`, `secondaryLabel` and `onSecondary` props.

### Quality of Life (QoL)

- In **ui-web and ui-native**, on **lib**, added `slot-objects` with the `OverlayButton` (web also `OverlayIconButton`, `OverlayBadge`, `OverlaySelect`) types and `splitButton`.
- In **tests**, on **ui-web and ui-native**, added Tailwind / NativeWind coverage and behaviour tests for the Pagination props, the Card defaults and the Modal / Drawer objects.

## v1.8.0 — Card, Modal, Drawer (web) and BottomSheet (native)

### Summary

Adds the Containment components Card, Modal and Drawer (web) and the native BottomSheet, read from Figma nodes `6:10456`, `2068:10076`, `2609:1556` and `2090:2953`. Purely additive: no existing API changes.

### Breaking Changes

None.

### Added

- In **Card** (web + native), on **Appearance, Selection, Opened, State and Read only**, added the component (Figma `6:10456`) with `appearance` (`outlined` · `solid`), `selected` (`aria-pressed`), `opened` / `defaultOpened` / `onOpenedChange`, `readOnly` and `disabled`; Hovered and Pressed are CSS / Pressable states.
- In **Card** (web + native), on **Header, Slot and Footer**, added the `leadingIcon`, `title`, `bottomLabel`, `badge`, `headerActions`, `expandable`, `onClose`, `footerStart`, `hint` and `footerActions` slots; `children` is the Slot shown while opened.
- In **Modal** (web + native), on **Size, Header, Slot and Footer**, added the component (Figma `2068:10076`) with `size` (`sm` 280 · `md` 480 · `lg` 640), `leadingIcon`, `title`, `description`, `closable`, `footer`, `secondaryLabel` / `primaryLabel` and `closeOnOverlayClick`.
- In **Drawer** (web), on **Size, Header, Tabs, Slot, Loader and Footer**, added the component (Figma `2609:1556`) with `size` (`sm` 280 · `md` 560 · `lg` 960), `onBack`, `leadingIcon`, `title`, `badge`, `description`, `headerActions`, `closable`, `tabs`, `loader`, and a footer with `closeButtonLabel`, `secondaryLabel` and `primaryLabel`.
- In **BottomSheet** (native), on **Handler, Header, Slot and Footer**, added the component (Figma `2090:2953`) with `open`, `expanded`, `background`, `handler`, `onBack`, `leadingIcon`, `title`, `description`, `headerActions`, `closable`, and a footer with the optional tertiary icon, `secondaryLabel` and `primaryLabel`.
- In **Storybook**, on **Containment**, added the Card, Modal and Drawer stories (BottomSheet is native only and has no web story).

### Updated

- **[Provisional]** In **Card** (web + native), on **content API**, the slot-based API is a code decision; Figma draws fixed content.
- **[Provisional]** In **Card** (web + native), on **Outlined / Hovered**, the look equals Enabled, as drawn in Figma.
- **[Provisional]** In **Card, Modal, Drawer and BottomSheet**, on **2px and 4px strokes**, the strokes are drawn as rings (web) and borders (native).
- **[Provisional]** In **Drawer** (web), on **Title**, the Display font is not in the token pipeline, so `font-sans` is used.
- **[Provisional]** In **Modal and Drawer** (web), on **dialog behaviour**, Escape, focus trap, scroll lock and focus restore are code-only (`useDialog`).
- **[Provisional]** In **BottomSheet** (native), on **Handler**, the Handler is not draggable.
- **[Provisional]** In **Modal and BottomSheet** (native), on **shadow**, `nativeShadow` draws a single layer.

### Removed

None.

### Quality of Life (QoL)

- In **ui-web**, on **lib**, added the `useDialog` hook (Escape, scroll lock, focus trap and restore).
- In **tests**, on **ui-web and ui-native**, added Tailwind / NativeWind coverage and behaviour tests for Card, Modal, Drawer and BottomSheet.

## v1.7.0 — DateInput mask and footer, TextInput bankFlag select, CommentInput resize, SearchInput icon

### Summary

Reworks DateInput (masked `dd/mm/aaaa` typing, a popover as wide as the field, an always-on Cancel / Apply footer), turns the TextInput `bankFlag` into a select and `prefix` / `suffix` into strings, makes the CommentInput Handler draggable, fixes the SearchInput leading icon and updates the Drag&Drop title tokens (web + native).

### Breaking Changes

In **SearchInput** (web + native), on **`leadingIcon`**, removed the prop; the `search` icon is fixed and not controllable, so callers must stop passing `leadingIcon`.

In **TextInput** (web + native, and PasswordInput / any component forwarding its props), on **`bankFlag`**, updated the prop from a node to a select (`none` · `mastercard` · `visa` · `american-express` · `elo`, default `none`), so callers passing a custom node must pick a brand.

In **TextInput** (web + native), on **`prefix` and `suffix`**, updated the props from nodes to strings.

In **DateInput** (web + native), on **popover**, updated the behaviour: picking a day no longer applies it; the value is committed only on Apply, so callers relying on `onValueChange` firing on pick now get it on Apply.

### Added

- In **DateInput** (web + native), on **popover Footer**, added the always-on Cancel / Apply footer with the `cancelLabel` and `applyLabel` props.
- In **PopOver** (native), on **`width`**, added the `anchor` option (100% of the trigger width).
- In **CommentInput** (web + native), on **Handler**, added the drag control that resizes the field vertically.

### Updated

- In **DateInput** (web + native), on **input**, updated the mask to `dd/mm/aaaa` (digits only, separators inserted while typing, placeholder and error hint use `aaaa`).
- In **DateInput** (web + native), on **popover and DatePicker**, updated the width to 100% of the input, responsive; the Calendar 312px cap is lifted inside it.
- In **DatePicker** (web), on **body**, updated the layout so it fills the available width.
- In **DragDrop** (web + native), on **Title-1 and Title-2**, updated the text token from `Surface/OnNeutral/VeryStrong` to `Opacity/Inverse/Strong`.
- In **TextInput** (web + native), on **BankFlag**, updated the slot to render the `BankFlag` mark of the selected brand; `none` is declared but not rendered.
- **[Provisional]** In **DateInput** (web + native), on **Footer**, the Cancel / Apply labels are English; outside mousedown and Escape discard the pending day.
- **[Provisional]** In **CommentInput** (web + native), on **Handler**, the drag has no keyboard equivalent; native draws the Handler with two rotated lines.
- **[Provisional]** In **DragDrop** and **DateInput**, the token and behaviour changes follow the request and were not re-read in Figma.

### Removed

- In **SearchInput** (web + native), on **leadingIcon**, removed the `leadingIcon` prop.

### Quality of Life (QoL)

- In **date helpers** (web + native), added `maskDate` and `displayFormat`.
- In **tests**, on **ui-web**, added coverage for the DateInput mask and footer, DragDrop titles, CommentInput resize, SearchInput icon and TextInput bankFlag / prefix / suffix.
- In **Storybook**, on **TextInput**, replaced the bankFlag node story with the select.

## v1.6.2 — ButtonLink max height, Drag&Drop dashed border, DatePicker QuickSelect default

### Summary

Binds the ButtonLink max height to the Figma values, draws the Drag&Drop box with the dashed border defined in Figma, and restores the QuickSelect panel by default in DatePicker, as in Figma (web + native).

### Breaking Changes

In **DatePicker** (web + native), on **`quickSelect`**, updated the default from `false` to `true` (the Figma default), so v1.6.0 / v1.6.1 callers that relied on the default now get the panel and must pass `quickSelect={false}` to hide it. **DateInput** keeps it off in its popover.

### Added

None.

### Updated

- In **ButtonLink** (web + native), on **container**, updated the max height to Spacement/x2 (16px) on SM and Spacement/x2,5 (20px) on MD.
- In **DragDrop** (web + native), on **box**, updated the 1px inside stroke from solid to dashed in every state.
- In **DatePicker** (web + native), on **QuickSelect**, updated the default to `true`.
- **[Provisional]** In **DragDrop** (web + native), on **box**, the dash length is the platform default; Figma defines 4 / 4 and CSS / React Native cannot set it.
- **[Provisional]** In **DatePicker** (web + native), on **QuickSelect**, the request was for a `quickselection` prop on Calendar; it never existed there (nor in Figma), so the default of the existing DatePicker `quickSelect` was restored instead.

### Removed

None.

### Quality of Life (QoL)

- In **tests**, on **ui-web and ui-native**, added coverage for the ButtonLink max height, the DragDrop dashed border and the DatePicker QuickSelect default.
- In **Storybook**, on **DatePicker**, replaced the `WithQuickSelect` story with `WithoutQuickSelect`.

## v1.6.1 — ButtonLink underline, FileCard Single and Calendar fixes

### Summary

Aligns ButtonLink with the Figma underline (a bottom-only 1px stroke instead of a four-side ring) in web and native, which fixes every component that uses it (Drag&Drop, AuthInput, Toast, TextInput, ComboBox, CounterInput, MessageInput, DateInput). Adjusts FileCard Single (max height, leading icon token, top-left alignment) and the Calendar (no border, max size, hidden scrollbar).

### Breaking Changes

None.

### Added

None.

### Updated

- In **ButtonLink** (web + native), on **container, all states**, updated the stroke from a four-side ring to a 1px bottom-only underline (`Stroke/Neutral/Strong`, `Stroke/Primary/Medium`, `Stroke/Neutral/Subtle` when disabled), drawn always with Outline On and only on Hovered / Pressed with Outline Off.
- In **DragDrop** (web + native), on **Browse link**, updated the ButtonLink to the underline above (no code change, it uses the shared ButtonLink).
- In **FileCard** (web + native), on **Single container**, updated the max height to Spacement/x6 (48px) and aligned the content to the top-left.
- In **FileCard** (web + native), on **leadingIcon**, updated the colour to `Surface/OnNeutral/Subtle` (Enabled, Disabled) and `Opacity/Inverse/Strong` (Actived, Filled, Error).
- In **Calendar** (web + native), on **container**, updated the max width to 312px and the max height to 284px.
- In **Calendar** (web + native), on **scroll**, updated the overflow so the scrollbar is hidden while the content stays scrollable.
- In **Calendar** (web + native), on **container**, removed the border; it now exists only on the QuickSelect panel.
- **[Provisional]** In **Calendar** (web + native), on **max width / max height**, 312 and 284 are inline pixel constants (`CALENDAR_MAX_WIDTH_PX`, `CALENDAR_MAX_HEIGHT_PX`) because the Figma values are not bound to variables.
- **[Provisional]** In **Calendar** (web + native), on **scroll**, "hidden" was read as a hidden scrollbar, not clipped content.
- **[Provisional]** In **FileCard** (web + native), on **Single container**, "align top-left" was read as `items-start justify-start` on the frame.

### Removed

- In **Calendar** (web + native), on **container**, removed the outside 1px `Opacity/Inverse/Subtle` border.

### Quality of Life (QoL)

- In **tailwind-config**, on **preset**, added the web-only `scrollbar-hidden` utility.
- In **tests**, on **ui-web and ui-native**, added coverage for the ButtonLink underline, FileCard Single and the Calendar limits.

## v1.6.0 — Pagination Navigation, AppHeader booleans, CommentInput, MessageInput, RangeSlider, FileUploader, DateInput, SideMenu

### Summary

Adds the Navigation boolean to Pagination, turns the AppHeader `wizard`, `chips` and `tabs` props into booleans, and adds eleven components from Figma: CommentInput, MessageInput, RangeSlider (+ SliderHandler), FileUploader (+ DragDrop, FileCard), DateInput (+ DatePicker, Calendar, DateCell) and SideMenu (web + native).

### Breaking Changes

In **AppHeader** (web + native), on **`wizard`, `chips` and `tabs`**, updated the props from objects / nodes to booleans, so v1.5.0 callers must pass `wizard` / `chips` / `tabs` as booleans and move their data to `wizardProps`, `chipsProps` and `tabsContent`. This changes the released v1.5.0 API of a component added one release earlier.

### Added

- In **Pagination** (web + native), on **previous / next buttons**, added the boolean `navigation` (default true) from Figma.
- In **AppHeader** (web + native), on **Wizard, Chips and Tabs rows**, added `wizardProps`, `chipsProps` and `tabsContent` to configure the rows the booleans show.
- In **CommentInput** (web + native), on **field**, added the multi-line input (Figma 18:1033) with label, helper, hint, counter, leading / trailing icons and the Enabled · Required · Filled · Error · Disabled states.
- In **MessageInput** (web + native), on **field**, added the message field (Figma 6:10129) with the emoji, attachment, camera, microphone and submit buttons as booleans and `onSubmit`.
- In **RangeSlider** and **SliderHandler** (web + native), on **Single / Range × Text / Input**, added the slider (Figma 2538:18881, 2538:17777) with `min`, `max`, `step`, `value`, `defaultValue` and `onValueChange`.
- In **FileUploader** (web + native), on **field and file list**, added the upload field (Figma 2666:11913) with Required, Error and Disabled states.
- In **DragDrop** (web + native), on **drop zone**, added the Drag&Drop box (Figma 2666:11915) with the `attachment` boolean and the Browse link.
- In **FileCard** (web + native), on **Single / Multiple × State**, added the `_FileCard` helper (Figma 2661:3514) with retry, cancel and an expandable list.
- In **DateCell** (web + native), on **Selection × Variant × State**, added the `_DateCell` helper (Figma 2480:6320) with Today.
- In **Calendar** (web + native), on **Days, Months, Years, Month+Years and Carroussel**, added the calendar (Figma 2480:7884) with single and range selection, `minDate` / `maxDate`, `locale` and `weekStart`.
- In **DatePicker** (web + native), on **Single / Double**, added the picker (Figma 2509:11015) with the `inputs` and `quickSelect` booleans.
- In **DateInput** (web + native), on **field and popover**, added the date field (Figma 2471:8982) that opens a DatePicker in a PopOver, with `align`, `format` and the TextInput states.
- In **SideMenu** (web + native), on **Opened On / Off**, added the menu (Figma 6:11182) with logo, top, main and bottom slots and the `expandable`, `header`, `account`, `topMenu` and `bottomMenu` booleans.
- In **icons**, on **library icons**, documented that MessageInput (smile, paperclip, camera, mic, send), FileCard (rotate-ccw), DatePicker (arrow-left-right) and SideMenu (panel-left-open / panel-left-close) need `IconProvider icons={allIcons}`.
- **[Provisional]** In **CommentInput**, on **Hint and Handler**, followed Figma's `OnSecondary/Medium` hint colour in Required / Error and drew the resize Handler as decoration only (not drawn on native).
- **[Provisional]** In **MessageInput**, on **submit button and Disabled**, drew the submit as ButtonIcon SM Primary Solid `send` and used the shared disabled frame.
- **[Provisional]** In **RangeSlider**, on **interaction**, added drag, click-to-jump (web), keyboard and accessibility actions, right-aligned second value and handlers that cannot cross.
- **[Provisional]** In **FileCard, FileUploader and DragDrop**, on **text styles, states and picking**, added the Title / Label styles, Actived as a data state, the filled / error presentation, drag-over as the Pressed look and, on native, an `onBrowse` callback instead of a built-in file picker.
- **[Provisional]** In **DateCell**, on **Range radii**, rounded RangeStart / RangeEnd on the outer side only and kept RangeMiddle square.
- **[Provisional]** In **Calendar and DatePicker**, on **behaviour and width**, added view drilling through the Period button, `Intl` labels in English, 12 years per page, a 320px width (no 312 token), English quick-select labels, and, on native, a vertical Double layout.
- **[Provisional]** In **DateInput**, on **typing and popover**, added free-text parsing on blur / Enter, the `aria-invalid` fallback and outside-click / Escape closing.
- **[Provisional]** In **SideMenu**, on **collapsed width and items**, used a 64px collapsed width (no 68 token), caller-provided menu items and library icons for the expand button.

### Updated

- In **AppHeader** (web + native), on **Storybook controls**, updated `wizard`, `chips` and `tabs` to booleans.
- In **Pagination** (web + native), on **Storybook controls**, added the `navigation` control.

### Removed

None.

### Quality of Life (QoL)

- Tests: behaviour tests for the new inputs, dates and SideMenu, Pagination `navigation` and AppHeader booleans; every new component and state is covered by the Tailwind and NativeWind compile tests.
- In **Storybook**, on **groups**, placed CommentInput, MessageInput, FileUploader, DragDrop, FileCard and DateInput under Inputs, RangeSlider, DateCell, Calendar and DatePicker under Selection, and SideMenu under Navigation.
- In **docs**, on **FIGMA-SYNC**, recorded the eleven components, their groups and the provisional items.

## v1.5.0 — ButtonSelect compact, Storybook controls, social marks, SearchInput, Pagination, AppHeader

### Summary

Fixes ButtonSelect `compact`, turns several story props into radio / select controls with the full icon library, and adds five components from Figma: BrandSocialMedia, ButtonSocial, SearchInput, Pagination and AppHeader (web + native).

### Breaking Changes

None. Behaviour change: `ButtonSelect compact` now renders only the trigger (the ButtonCTA segment and the divider are gone) and is capped at 24 / 32 / 48 / 64 px for xs / sm / md / lg; the accessible name comes from `menuLabel`. The size / appearance control changes are Storybook controls only, so no component API changed.

### Added

- In **BrandSocialMedia** (`@omn1/icons`, web + native), on **`variant`**, added the 24×24 brand marks (Figma 311:2224) with their own colours and gradients.
- In **ButtonSocial** (web + native), on **Size × Appearance × State**, added the component (Figma 310:997) with `socialMedia`, `trailingIcon` and `loading`.
- In **SearchInput** (web + native), on **field**, added the pill input (Figma 6:10088) with leading icon, clear button, trailing icon and Loading state.
- In **Pagination** (web + native), on **`variant`**, added Pages / Lines / Numbers (Figma 2320:1211) with `amount`, `page`, `defaultPage` and `onPageChange`.
- In **AppHeader** (web + native), on **Navigation, Wizard, Tabs, LoaderLine and SystemBar rows**, added the header (Figma 2154:5560); each Figma boolean is a prop.
- **[Provisional]** In **Pagination**, on **page items**, added the active / idle chrome, the 2–12 `amount` range and the controlled / uncontrolled API; Figma only draws five items.
- **[Provisional]** In **AppHeader**, on **default icons, system bar, content alignment and LoaderLine**, added `arrow-left` / `ellipsis` defaults, an empty system-bar strip (no clock or status glyphs), left-aligned content and a static progress fill.
- **[Provisional]** In **ButtonSocial**, on **Loading / Disabled**, kept the brand mark in its own colours.

### Updated

- In **ButtonSelect** (web + native), on **`compact`**, updated it to hide the ButtonCTA segment and the divider and to respect `max-w-x3 / x4 / x6 / x8` per size.
- In **ButtonSelect**, on **Storybook controls**, updated `size` to a radio and `appearance` to a select.
- In **ButtonList**, on **Storybook control**, updated `size` to a radio.
- In **ButtonLink**, on **Storybook controls**, added `size` (radio), `variant` (select), `outline` (radio), `leadingIcon` / `trailingIcon` (select) and `text` (text, rendered as `children`).
- In **ButtonIcon**, on **`icon` control**, updated the list to the full icon library.
- In **Badge, ButtonCTA, Callout, ChipsSelect, PasswordInput, TextInput and Toast**, on **icon controls**, updated the lists from the 37 core icons to the full library (v1.3.0 used the core set only).

### Removed

None.

### Quality of Life (QoL)

- Tests: ButtonSelect compact, Pagination, AppHeader, ButtonSocial, SearchInput behaviour; the new components are covered by the Tailwind and NativeWind compile tests.
- In **docs**, on **FIGMA-SYNC**, recorded the five new components, their Storybook groups (BrandSocialMedia → Data Display, ButtonSocial → Button, SearchInput → Inputs, Pagination and AppHeader → Navigation) and the provisional items.

## v1.4.0 — ComboBox popover anchor, PasswordInput requirements default, AuthInput native paste

### Summary

The ComboBox list now floats over the helper with the right gap, PasswordInput shows its requirements by default, and the native AuthInput accepts a paste / one-time-code autofill. Two other reported native bugs were checked and are not debts.

### Breaking Changes

None. The new `requirements` default is a behaviour change: PasswordInput now shows the rule badges and blocks form submission while a rule is missing; pass `requirements={false}` to keep the old look.

### Added

- In **AuthInputBase** (native), on **`maxLength`**, added the prop (default 1) so a cell can receive more than one character.
- In **AuthInput** (native), on **cell input**, added `applyCellInput` (exported, pure) that distributes a paste / autofill across the cells and keeps only the new character when typing over a filled cell.

### Updated

- In **ComboBox**, on **PopOver**, updated the anchor from the whole root (below the helper) to the field (`data-slot="field-anchor"`), so the list sits `Spacement/VerySubtle` under the field and floats over the helper (`z-10`) instead of being pushed below it.
- In **PasswordInput** (web + native), on **`requirements`**, updated the default from `false` to `true`; the Storybook default story shows the badges and `WithRequirements` became `WithoutRequirements`.
- In **AuthInput** (native), on **cells**, updated `maxLength` from a fixed 1 to `amount - index`, which fixes the paste / autofill that the single-character limit swallowed.

### Removed

None.

### Quality of Life (QoL)

- Tests: `applyCellInput` (paste, typing over a filled cell, erase), ComboBox anchor, PasswordInput default; the popover gap was measured in the built Storybook (8px, list above the helper).
- In **docs**, on **FIGMA-SYNC**, recorded that the native PopOver `onClose` stays the backdrop dismiss (not a header trigger) and that native Accordion / Account / ContentItem text props are strings.

## v1.3.1 — TextInput Button compatibility, ComboBox gap, AuthInput Resend state

### Summary

Reverts the v1.3.0 breaking change on TextInput's `button`, aligns the ComboBox list gap with Figma and makes the AuthInput Resend follow the ButtonLink states.

### Breaking Changes

None. This release undoes the v1.3.0 breaking change: `TextInput.button` accepts `boolean | ReactNode` again.

### Added

None.

### Updated

- In **TextInput**, on **`button`**, updated the type to `boolean | ReactNode`: `true` renders the default ButtonIcon (`buttonIcon`, `buttonLabel`, `onButtonClick` / `onButtonPress`), a node replaces it as before. Removed `buttonSlot` (never released without this fix); PasswordInput passes its toggle through `button` again.
- In **ComboBox**, on **PopOver gap**, updated the gap between the input and the list from `Spacement/ExtraSubtle` to `Spacement/VerySubtle` (`mt-very-subtle`, `mb-very-subtle` when opening upward).
- **[Provisional]** In **AuthInput**, on **Resend ButtonLink**, updated the countdown state to the real ButtonLink Disabled state (no Hovered / Pressed, not focusable) instead of an `aria-disabled` link that kept reacting to hover and press; interpretation of "follow the ButtonLink main component".

### Removed

None.

### Quality of Life (QoL)

- Tests: TextInput accepts a node, ComboBox gap, Resend disabled while counting down.

## v1.3.0 — SegmentedControl drag, ButtonSelect divider, icon selects, Storybook groups

### Summary

SegmentedControl can be dragged across its segments, the ButtonSelect divider follows the Figma Div tokens per state, several `leadingIcon` / `variant` props became selects, TextInput's `Button` is a boolean, and Storybook is grouped by component family.

### Breaking Changes

- In **TextInput**, on **`button`**, changed the type from `ReactNode` to `boolean` (Figma: Button). Use `button` + `buttonIcon` / `buttonLabel` / `onButtonClick` (`onButtonPress` on native); a custom control goes in `buttonSlot`. Same on **PasswordInput**, which no longer omits `leadingIcon`.

### Added

- **[Provisional]** In **SegmentedControl**, on **`_SegmentBase`**, added drag across segments (web: pointer events, native: PanResponder) with a 4px threshold, whole-step snapping, disabled segments skipped and no click fired after a drag; Figma does not specify the interaction.
- In **TextInput**, on **Button**, added `buttonIcon` (default `x`), `buttonLabel`, `onButtonClick` / `onButtonPress` and `buttonSlot` (used by PasswordInput's show / hide toggle).
- In **PasswordInput**, on **LeadingIcon**, added the `leadingIcon` prop (it was omitted).
- In **Storybook**, on **sidebar**, added the groups Button, Containment, Data Display, Feedback, Inputs, Navigation and Selection (`storySort`), and a standing rule in `CLAUDE.md`.

### Updated

- In **ButtonSelect**, on **Div**, updated the divider stroke to the Figma tokens read from all 252 variants (Size group × Appearance × State; hover / pressed / focus follow the segments on web).
- In **Spinner**, on **`variant`**, updated the Storybook control to a select.
- In **Toast** and **Callout**, on **`leadingIcon`**, updated the Storybook control to the full icon library.
- In **ChipsSelect** and **PasswordInput**, on **`leadingIcon`**, updated the Storybook control to a select of the full icon library.
- In **TextInput**, on **Button**, updated the Storybook controls: `button` is a boolean and its nested settings show only while it is on.
- In **Storybook**, on **titles**, moved every `Components/X` story under its group (e.g. `Button/ButtonCTA`).

### Removed

None.

### Quality of Life (QoL)

- Tests: SegmentedControl drag (`dragTargetIndex`, threshold, no click after drag), ButtonSelect divider table, TextInput Button boolean; the Tailwind / NativeWind coverage renders every ButtonSelect state.

## v1.2.0 — SegmentedControl, Stepper, Breadcrumbs, AssetItem Informative

### Summary

Three navigation / selection components land from Figma on web and native (SegmentedControl, Stepper, Breadcrumbs), AssetItem gains the Informative variant and the Callout Informative now uses it.

### Breaking Changes

None.

### Added

- In **SegmentedControl**, on **component**, added Amount 2–5 of `_SegmentBase` (Selection Off / On × State) with LeadingIcon, text, Badge (Neutral · Subtle · MD, Disabled when disabled) and TrailingIcon, using the `shadow-level-1` / `nativeShadow("level-1")` effect token on the On segment.
- **[Provisional]** In **SegmentedControl**, on **behaviour**, added radiogroup semantics with arrow-key navigation (skipping disabled segments), a `Stroke/Primary/Medium` focus ring and `w-full` width (312 has no token); the Figma `Loader` and `Button` slots are not implemented.
- In **Stepper**, on **component**, added Amount 2–6 of `_StepItem` (State Idle / Active / Success × Step Start / Middle / End) with the number (`showValue`) and `labels`.
- **[Provisional]** In **Stepper**, on **current**, added `current` (1-based) that derives Success / Active / Idle because Figma draws each step state in isolation, `w-full` width (400 has no token), the Active stroke weight (unbound in Figma, 1px) and the check icon colour (`OnPrimary/VerySubtle`).
- In **Breadcrumbs**, on **component**, added `Breadcrumbs` and `Breadcrumb` (Size SM / MD × Selection Off / On × State Enabled · Hovered · Pressed · Focused · Disabled) with LeadingIcon and the "/" Divisor.
- **[Provisional]** In **Breadcrumbs**, on **current**, added `current` (0-based, default the last crumb, `aria-current="page"`) because Figma draws the first crumb as Selection=On; the `ButtonClosable` and `TrailingIcon` slots are not implemented.
- In **AssetItem**, on **Variant**, added Informative × Subtle (`Opacity/Information/VerySubtle`, `OnInformation/Strong`) · Strong (`Surface/Information/Medium`, `OnInformation/VeryStrong`) for Text, Icon and Image.
- In **Storybook**, on **stories**, added SegmentedControl, Stepper and Breadcrumbs and the Informative AssetItem.

### Updated

- In **Callout**, on **Informative AssetItem**, updated the tile from the Danger variant to the Informative one (Figma fixed the binding), so the red-tile anomaly is resolved.
- In **Callout**, on **LeadingIcon**, checked every Variant in Storybook: the icon renders with the same colour as the title (the unbound Figma icons stay **[Provisional]**).
- In **docs**, on **FIGMA-SYNC / FINDINGS**, added the v1.2.0 section, three component rows and anomaly 17.

### Removed

None.

### Quality of Life (QoL)

- Tests: every SegmentedControl / Stepper / Breadcrumbs variant compiles in Tailwind and NativeWind; behaviour tests for selection, arrow keys, derived Stepper states, current crumb and the Informative AssetItem.

## v1.1.8 — Informative variant, Toast / Tooltip fixes

### Summary

Callout and Badge gain the Informative variant, Callout's `assetItem` / `badge` props become booleans, and Toast, Callout and Tooltip are re-synced with the corrected Figma bindings.

### Breaking Changes

- In **Callout**, on **`assetItem` and `badge` props**, updated both from `string` to `boolean` (web and native). Pass `assetItem` / `badge` to show the slot and use the new `assetItemText` (default `"OM"`) / `badgeText` (default `"Badge"`) to customise the label.

### Added

- In **Callout**, on **Variant**, added Informative (`Surface/Information/VerySubtle` fill, `Opacity/Information/Subtle` stroke, `OnInformation/Strong` title and icon).
- In **Callout**, on **props**, added `assetItemText` and `badgeText`.
- In **Badge**, on **Variant**, added Informative × Strong · Subtle · Outlined (72 variants in total).
- **[Provisional]** In **Callout**, on **Informative AssetItem**, kept the Danger tile that Figma binds to this variant (`Opacity/Danger/VerySubtle`); it looks like a Figma mistake (FINDINGS.md item 16).

### Updated

- In **Toast**, on **Success**, updated the tokens to the corrected Figma bindings (`Surface/Success/VerySubtle` fill, `Stroke/Success/Subtle`, `OnSuccess/Strong` text; it no longer renders pink).
- In **Toast**, on **border**, updated the stroke of every variant to `Stroke/{Variant}/Subtle`.
- In **Toast**, on **Container**, updated the gap to `VerySubtle` (Figma changed it).
- In **Callout**, on **Size SM**, updated the gap to `VerySubtle` (MD stays `Subtle`, as in Figma).
- In **Callout**, on **LeadingIcon**, locked the icon colour per variant in the tone map (Success and Primary use the title colour, Neutral uses `OnNeutral/Strong`).
- In **Badge**, on **LeadingIcon**, documented that the icon follows the text colour (Warning / Strong is `OnWarning/VeryStrong`, already correct).
- In **Tooltip**, on **Ribbon**, updated Align Left / Right to the Figma shapes (the tip sits on the corner, not centred); Center is unchanged.
- In **Tooltip**, on **Primary Ribbon**, updated the colour to `OnPrimary/Medium`.
- **[Provisional]** In **Callout**, on **LeadingIcon**, Secondary / Warning / Danger (and Neutral SM) are unbound in Figma; code follows the title colour.

### Removed

None.

### Quality of Life (QoL)

- Tests and stories: Informative Callout / Badge, boolean props, Toast tokens and Tooltip ribbon paths are covered in web and native.

## v1.1.7 — Callout, Toast, Tooltip, Wizard

### Summary

Four feedback / navigation components land from Figma on web and native: Callout, Toast (with a provider and `useToast`), Tooltip and Wizard.

### Breaking Changes

None.

### Added

- In **Callout**, on **component**, added Size SM / MD × Appearance Rounded / Sharped × Variant Neutral · Primary · Secondary · Success · Warning · Danger with LeadingIcon, AssetItem, title, description, free `children` slot, Badge, ButtonCTA and ButtonDismiss.
- **[Provisional]** In **Callout**, on **LeadingIcon and ButtonCTA**, used the title colour for the icon (the Figma instance has no readable colour) and ButtonCTA Outlined · Neutral (XS on SM, SM on MD).
- In **Toast**, on **component**, added Variant Neutral · Primary · Success · Warning · Danger with AssetItem, LeadingIcon, title, description, ButtonDismiss and the footer (BottomLabel + ButtonLink), using the `shadow-level-3` / `nativeShadow("level-3")` effect token.
- **[Provisional]** In **Toast**, on **Success**, kept the Secondary tokens that Figma binds to this variant (it renders pink, unlike Callout's green Success); on **width**, used `w-full` because 312 has no spacing token.
- **[Provisional]** In **Toast**, on **ToastProvider / useToast**, added an imperative API (bottom stack, 5 s auto-dismiss, `aria-live`) that Figma does not specify.
- In **Tooltip**, on **component**, added `TooltipBubble` (Variant Neutral · Primary · Inverse × Align Center · Left · Right × Cursor, with the 8×4 Ribbon and `shadow-level-2`) and the `Tooltip` trigger wrapper.
- **[Provisional]** In **Tooltip**, on **behaviour**, added placement above the trigger, hover / focus / Escape on web, long-press on native, `role="tooltip"` and the `mouse-pointer-2` cursor glyph.
- In **Wizard**, on **component**, added Amount 2–8 × Label from the Wizard Step (Idle / Active) tokens.
- **[Provisional]** In **Wizard**, on **current**, added `current` (steps up to it are Active) because Figma only draws the first step Active.
- In **Storybook**, on **stories**, added Callout, Toast, Tooltip and Wizard.

### Updated

- In **docs**, on **FIGMA-SYNC / FINDINGS**, added the v1.1.7 section, four component rows and anomaly 15.

### Removed

None.

### Quality of Life (QoL)

- Tests: every Callout / Toast / Tooltip / Wizard variant compiles in Tailwind and NativeWind; behaviour tests for dismiss, the provider (auto-dismiss, stacking), Tooltip hover / focus / Escape and Wizard clamping.

## v1.1.6 — Mono font token, AuthInput divisor

### Summary

The Mono text styles from Figma become a font-family token (`font-mono`) used by CounterInput, and AuthInput takes the Figma divisor colour and English copy.

### Breaking Changes

None.

### Added

- In **tokens**, on **font-family**, added `mono` (Share Tech Mono) as `--omn1-font-family-mono` and the Tailwind `font-mono` utility, from the Figma text styles `Mono/*`.
- **[Provisional]** In **tokens**, on **font-family-mono**, declared the family in code because Figma has no font-family variable; the Mono styles bind Weight/Medium on a font that ships only Regular.
- In **ThemeProvider**, on **fonts**, added `mono` to the brand fonts (web CSS variable; native `DEFAULT_FONTS.mono`).
- In **Storybook**, on **Typography**, added the Mono styles section and loaded `@fontsource/share-tech-mono`.

### Updated

- In **CounterInput**, on **Value**, updated the font to `font-mono` (`Mono/Body MD` for SM, `Mono/Body LG` for MD), web and native.
- In **AuthInput**, on **Divisor**, updated the line colour to `Stroke/Neutral/Subtle`, web and native.
- In **AuthInput**, on **Resend text**, updated the default copy to the Figma English text "Didn’t receive code yet?".
- In **docs**, on **FIGMA-SYNC / FINDINGS**, added the v1.1.6 section and marked anomaly 14 (a), (c) as resolved.

### Removed

None.

### Quality of Life (QoL)

- Tests: the font-family tokens in the build output, and the CounterInput value in the Mono style.

## v1.1.5 — Review: Accordion, ContentItem, ComboBox, CounterInput, AuthInput, AuthInputBase

### Summary

Accordion gets its open border fixed and a free children slot, ContentItem icons and labels are corrected, and four components land from Figma on web and native: ComboBox, CounterInput, AuthInput and AuthInputBase.

### Breaking Changes

None.

### Added

- In **ComboBox**, on **component**, added Appearance Full / Compact × Align Bottom / Top × State (Enabled, Required, Active, Filled, Loading, AutoCompleted, Error, Disabled) with Label, LeadingIcon, TrailingIcon, Hint, ButtonLink and an ItemSelect list in a PopOver (`rounded` rows, `options` prop).
- **[Provisional]** In **ComboBox**, on **Required / Error / Loading / AutoCompleted / Disabled**, reused the TextInput tokens of the same state; they were not re-read in this component.
- In **CounterInput**, on **component**, added Size SM / MD × State Enabled / Disabled / Required with ButtonMinus, Value, ButtonAdd, Label and Helper (Hint, Counter, ButtonLink), plus `value` / `min` / `max` / `step`.
- **[Provisional]** In **CounterInput**, on **Value**, used `font-sans` with tabular numbers because Figma's mono family (Share Tech Mono) has no token.
- In **AuthInputBase**, on **component**, added the 48×48 cell with the nine states (Hovered / Pressed / Active are CSS states).
- In **AuthInput**, on **component**, added Amount 4 / 6 × Divisor with the Resend row, focus advance, Backspace, paste and `onComplete`.
- **[Provisional]** In **AuthInput**, on **Resend**, used English default copy (Figma is Portuguese) and a `Stroke/Neutral/Strong` Divisor (the Figma line is an image).
- In **Storybook**, on **stories**, added ComboBox, CounterInput, AuthInput and AuthInputBase.
- In **cn**, on **border widths**, added the side widths (`border-b-very-subtle`, …) to the tailwind-merge config.

### Updated

- In **Accordion**, on **open=true**, updated the stroke to the bottom side only (`border-b-very-subtle`); it was drawn on all four sides.
- In **Accordion**, on **children**, updated the panel to a free slot (text, icon, image, any layout); native wraps a plain string in a `Text`.
- In **ContentItem**, on **LeadingIcon / TrailingIcon**, updated the colour to `Surface/On<variant>/<appearance>`, as in Figma (web icons had no colour).
- In **ContentItem**, on **TopLabel / BottomLabel / Suffix / Badge**, updated empty strings to count as absent, and the Storybook controls to start as empty text inputs.
- In **ContentItem**, on **native text slots**, kept the slots typed `string` so a `View` cannot reach a `Text` (Graphify finding on PR #9).
- In **docs**, on **FIGMA-SYNC / FINDINGS**, added the v1.1.5 section, four component rows and anomaly 14.

### Removed

None.

### Quality of Life (QoL)

- Tests: behaviour tests for ComboBox, CounterInput, AuthInput and AuthInputBase, Accordion border and free slot, ContentItem icon colours; Tailwind and NativeWind coverage for every new class.

## v1.1.4 — Review: `text` prop, ContentItem labels, ItemSelect tokens, rounded popover lists

### Summary

Review of v1.1.3: ContentItem label props open a text control in Storybook, text props are named `text` (never `children`), ItemSelect text and icon colours follow Figma, and the ChipsSelect / ButtonList popover lists default to `appearance="rounded"`.

### Breaking Changes

- In **ItemSelect**, on **text**, renamed the `children` prop to `text` (`string`), on web and native.
- In **AssetItem**, on **text**, renamed the `children` prop to `text` (`string`), on web and native.
- In **ContentItem**, on **text**, renamed the `children` prop to `text` (`string`), on web and native.
- In **ContentItem**, on **topLabel / bottomLabel / suffix / badge**, narrowed the type from `ReactNode` to `string`.
- In **Accordion** and **Account**, on **title / label / username**, narrowed the type from `ReactNode` to `string`.

### Added

- In **ItemSelect**, on **defaults**, added `ItemSelectDefaultsContext` so a list can provide a default `appearance` to its rows; an explicit prop wins.
- **[Provisional]** In **ItemSelect**, on **LeadingIcon / TrailingIcon**, made both inherit the text colour; Figma icon instances expose no readable colour binding.

### Updated

- In **ContentItem**, on **TopLabel / BottomLabel**, updated the Disabled colour to `OnNeutral/Subtle`.
- In **ContentItem**, on **Storybook**, updated the label props to open a text control.
- In **ItemSelect**, on **text**, updated the Enabled colour per Variant (Primary / Danger `…/Medium`, Success / Warning `…/Strong`).
- In **ChipsSelect**, on **popover list**, updated the ItemSelect rows to default to `appearance="rounded"`.
- In **ButtonList**, on **popover list**, updated the ItemSelect rows to default to `appearance="rounded"`.
- In **docs**, on **FIGMA-SYNC**, added the v1.1.4 section and updated the ItemSelect provisional notes.

### Removed

None.

### Quality of Life (QoL)

- Tests: ChipsSelect / ButtonList default `rounded` (explicit prop wins), ItemSelect stays squared alone, ContentItem Disabled labels, native compile test covers the new style helpers.

## v1.1.3 — Avatar, AvatarStack, ContentItem, Accordion, Account

### Summary

Five components from Figma (Avatar, AvatarStack, ContentItem, Accordion, Account) land on web and native with the same props, plus Storybook stories and tests.

### Breaking Changes

None.

### Added

- In **Avatar**, on **component**, added Size SM / MD / LG × Content (`text` / `icon` / `image`) × Border × DotStatus × Disabled. Hovered / Pressed are CSS states and apply when `onClick` (web) or `onPress` (native) is given.
- **[Provisional]** In **Avatar**, on **label**, used `font-sans` (Barlow) because Figma sets IBM Plex Sans, which the library does not have.
- **[Provisional]** In **Avatar**, on **Disabled image**, drew 0.4 opacity (web adds a saturation-blend overlay; native has no blend) because no opacity token exists.
- **[Provisional]** In **Avatar**, on **DotStatus**, added `dotStatusVariant` (default `success`); Figma has no such property.
- In **AvatarStack**, on **component**, added Size SM / MD / LG with overlapping image Avatars and a "+N" chip.
- **[Provisional]** In **AvatarStack**, on **Amount**, derived the Figma variant from `avatars.length` and `max` (default 4).
- In **ContentItem**, on **component**, added Size SM / MD / LG × Variant (7) × Appearance Subtle / Medium / Strong with Avatar, LeadingIcon, TopLabel, Text, Suffix, BottomLabel, TrailingIcon and Badge slots.
- **[Provisional]** In **ContentItem**, on **Avatar**, used the 36px Avatar for LG (Figma draws 36 on Subtle and 24 on Strong), made icons inherit the text colour and used a Primary / Subtle Badge.
- In **Accordion**, on **component**, added Size SM / MD with `open` / `defaultOpen` / `onOpenChange`, LeadingIcon, Title, Label, swappable TrailingIcon and the panel slot.
- **[Provisional]** In **Accordion**, on **Focused**, drew the 4px OUTSIDE `Stroke/Danger/Medium` ring exactly as Figma does, and tinted only the header on Hovered / Pressed when open.
- In **Account**, on **component**, added Appearance Full / Compact × Read only × Disabled with Avatar, Username, Label, ButtonMore and the Menu slot (Actived).
- **[Provisional]** In **Account**, on **Actived**, exposed the state with `aria-expanded` (`accessibilityState.expanded` on native) and, on Compact, a compact PopOver on web / an inline menu on native.
- In **Storybook**, on **stories**, added Avatar, AvatarStack, ContentItem, Accordion and Account with radio / boolean controls and icon pickers.

### Updated

- In **docs**, on **FIGMA-SYNC / FINDINGS**, added the five components, the `aria-expanded` state mapping and Figma anomaly 13.

### Removed

None.

### Quality of Life (QoL)

- Tests: coverage for every new class on web (Tailwind) and native (NativeWind compile), plus behaviour tests for Avatar, AvatarStack, ContentItem, Accordion and Account.

## v1.1.2 — Selection controls, Chips trailing icon, Storybook controls

### Summary

Selection controls (Checkbox, Radiobutton, Toggle) become label-free primitives driven by a boolean `selection` prop, Chips swap the ButtonIcon for a fixed trailing `circle-x`, and several Storybook controls are reorganised to mirror Figma.

### Breaking Changes

- In **Checkbox**, on **props**, removed `label` and `description`. Compose the label outside the component.
- In **Radiobutton**, on **props**, removed `label` and `description`. Compose the label outside the component.
- In **Toggle**, on **props**, removed `label` and `description`. Compose the label outside the component.
- In **Chips**, on **ButtonIcon**, removed `buttonIcon`, `onClose` and `closeLabel`. The selected state now shows a fixed trailing `circle-x`.

### Added

- In **Checkbox**, on **props**, added `selection` (boolean) and `defaultSelection`. It aliases `checked` and syncs from the prop while the user can still toggle.
- In **Radiobutton**, on **props**, added `selection` (boolean).
- In **Toggle**, on **props**, added `selection` (boolean) and `defaultSelection`.
- **[Provisional]** In **Toggle**, on **Handle**, added drag interaction (web: pointer events; native: `PanResponder`). It snaps at half travel and a drag never fires the click. Not prototyped in Figma.
- In **Chips**, on **TrailingIcon**, added a fixed `circle-x` shown when selected (no boolean, no swap instance).
- In **ItemSelect**, on **LeadingIcon / TrailingIcon**, added a picker over the whole Icons library (default `maximize`).
- In **PasswordInput**, on **Requirements**, added editable string labels for each Badge, grouped as nested controls in Storybook.

### Updated

- In **ChipsSelect**, on **Size**, changed the Storybook control to `type=radio` (SM / MD).
- In **ItemSelect**, on **Size / Variant / Appearance**, changed the Storybook controls to `type=radio`.
- In **ItemSelect**, on **Disabled**, changed the Storybook control to `type=boolean`.
- In **ItemSelect**, on **Storybook canvas**, set the default width to 312px and reordered props to match Figma.
- In **TabsBase**, on **Storybook controls**, split TabsBase props and ButtonList props into separate groups (ButtonList is nested).
- In **Checkbox**, on **onChange**, updated the handler order so a caller's `onChange` no longer replaces the internal `selection` handler; the box toggles and the callback runs.
- In **Toggle**, on **Handle**, updated pointer-cancel handling: a cancelled drag snaps back, commits nothing and no longer swallows the next click.
- In **Radiobutton** (native), on **RadioGroup**, updated a button without `value` to behave standalone, so its selected state matches `onCheckedChange`.
- In **PasswordInput**, on **Requirements** story, updated the Badge text mapping so a rule without a text control keeps the library label.
- **[Provisional]** In **ButtonLink** (native), on **border**, always render a transparent border so Outline and Pressed cause no layout shift. Web already matched Figma in all 32 variants; the requested rework has no Figma delta yet.

### Removed

- In **Chips**, on **ButtonIcon**, removed the nested ButtonIcon import (see Breaking Changes).

### Quality of Life (QoL)

- Storybook wraps every story in `IconProvider` with the full library, so any icon name works in controls.
- Radio and boolean controls replace free-text and select controls across the stories above, matching Figma's property types.
- Docs: `docs/FIGMA-SYNC.md` and `docs/FINDINGS.md` updated with the provisional items and two Figma anomalies (orphan `ButtonIcon` property in Chips; ButtonLink Neutral / Off / Hovered stroke OUTSIDE).

## v1.1.1 — Forma DJR Display removal

### Summary

The Forma DJR Display font is removed from the code base.

### Breaking Changes

None.

### Added

None.

### Updated

- In **PopOver** (native), on **backdrop**, fixed the tap handling flagged by Graphify.

### Removed

- In **tokens**, on **font-family**, removed Forma DJR Display from the authored tokens, normaliser, runtime resolver, theme providers and docs. It remains only in the Figma export (`Colors/Light.json`) until removed in Figma.

### Quality of Life (QoL)

None.

## v1.1.0 — AssetItem, DotStatus, ButtonSelect

### Summary

New components and an opt-in full icon library.

### Breaking Changes

None.

### Added

- **AssetItem**, **DotStatus** (**[Provisional]** stroke uses `Key/Global/White`) and **ButtonSelect** components.
- In **PopOver**, on **header / footer**, added slots and a compact width.
- In **icons**, added the ~1454-name Lucide library as opt-in (`@omn1/icons/all`).
- In **TabsBase** story, added a ButtonList example.

### Updated

- In **ItemSelect**, on **DotStatus**, now uses the DotStatus component.

### Removed

- In **icons**, on **brand logos**, removed the non-Lucide social logos.

### Quality of Life (QoL)

None.

## Changelog format

Every release uses these sections, in this order. Empty sections say `None.`

1. **Title + Version** — `## vX.Y.Z — short title`
2. **Summary** — one or two sentences.
3. **Breaking Changes** — anything consumers must change; same sentence shape as below.
4. **Added** — `In {component/token}, on {element}, added {context}.`
5. **Updated** — `In {component/token}, on {element}, updated {context}.`
6. **Removed** — `In {component/token}, on {element}, removed {context}.`
7. **Quality of Life (QoL)** — tooling, Storybook, docs and DX improvements.

Rules: anything not verified against Figma starts with **[Provisional]** (and is listed in `docs/FIGMA-SYNC.md`); entries are written in English; a breaking change is listed under Breaking Changes and, if it is also a removal, referenced from Removed.
