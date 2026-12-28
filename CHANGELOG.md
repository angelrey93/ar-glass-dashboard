# Changelog

## v1.0.0-rc.5 — Cleaning statistic formatting

- Format cleaning statistics using the dashboard locale and at most two decimal places. Preserve sensor units and omit redundant trailing zeros.

## v1.0.0-rc.4

- Show the robot name, localized status and battery on Home. Link optional cleaning, map and maintenance controls from guided setup or dashboard settings.

- Default to a separate dashboard. Reusing the current wizard dashboard requires an explicit selection and confirmation with its URL.
- Keep available registry results when another registry fails. Show unassigned entities for manual selection and provide a control to show all visible entities.
- Warn in the review when no entities are associated with the selected rooms.

## v1.0.0-rc.3 — Temperature room navigation
- Link temperature markers to existing AR Glass room pages without YAML; suggest the room automatically when the configured sensor matches exactly one room.
- Store a dashboard-relative room path and show a localized live temperature; keep the native entity panel for other indicators and unlinked temperature markers.
- Preserve existing maps, add Italian/English guides and browser navigation tests.

## v1.0.0-rc.2 — Visual floor plan setup
- Upload PNG, JPEG or GIF images directly to Home Assistant using its image upload endpoint (administrator, up to 9 MB); keep local-path compatibility, including existing WebP images.
- Preview day/night images and position entity markers by clicking or tapping; optional numeric position fields remain available.
- Use the same editor in guided setup and managed settings; adopt existing saved map images and marker fields without overwriting other customizations.
- Local image validation, visible errors, and no external image URLs. Added bilingual floor plan guide and regression tests.

## v1.0.0-rc.1 — Release candidate hardening
- Increase room icons (34 px standard, 28 px compact) and temperature labels (15–22 px standard, 14 px very narrow); display Celsius and Fahrenheit.
- Require consistent confirmation and current capabilities for Security center arming; no direct disarm or PIN bypass. Require affirmative admin status for wizard writes.
- Limit robot commands to configured entities and supported values; restrict map URLs, cancel outdated map requests and release object URLs.
- Restrict intercom input to configured go2rtc stream names; clean up overview timers and avoid rebuilding unchanged security and floorplan content.
- Extend simulated test coverage and document remaining real-device compatibility checks. This is a release candidate, not an independently certified stable release.

## v0.9.0 — Responsive and Diagnostics
- Read-only diagnostics from Settings: check saved AR cards, entity availability, incomplete optional features and internal navigation.
- Copy a counts-only anonymous report; entity IDs, view names and URLs remain visible locally only.
- Improved narrow overview and room cards, long values, localized room temperature, and responsive setup/diagnostic layout.
- Extended browser layout regression tests at phone and tablet widths. Real iOS and multi-household testing still required.

## v0.8.0 — Smart Device Discovery
- On-demand registry refresh in Settings → Rooms, with area-scoped suggestions and new-since-save indicators.
- Review unavailable, missing and moved entities; explicit add, remove or move controls in the unsaved draft only.
- Report unassigned controls and excluded areas; preserve selected entities and avoid duplicate suggestions.
- Allow a unique management card on a custom settings view path; retain conflict and administrator checks.
- Extend bilingual documentation and regression tests.

## v0.7.0 — Permanent configuration center
- Generated dashboards include a persistent Settings view for editing rooms, devices, weather, colors and features.
- Stable room paths, administrator-only saving, local JSON backup export and conservative three-way merging of managed configuration with live manual edits.
- Conflicting or concurrent edits block saving; compatible older wizard dashboards can adopt the management view after review.
- Updated bilingual setup guide and regression tests; real-device beta validation remains pending.

## Documentation refresh (after v0.6.4, no JavaScript changes)
- Bilingual quick setup, update and troubleshooting guide.
- Dedicated Ring Intercom guide distinguishing native events/buttons, Ring-MQTT and optional compatible WebRTC/go2rtc audio.
- Updated energy guidance, beta checklist, security notes and manual dashboard example.

## v0.6.4 — home controls and intercom (public beta)
- Home alarm indicators translate alarm states and show supported arm/disarm controls. PIN remains in the native Home Assistant dialog; no-code arming requires confirmation.
- Include a linked humidity metric whenever the Air center is enabled, even if the sensor is configured later.
- Optional intercom in setup with filtered call-event and door-button candidates, explicit release-button selection, and optional go2rtc stream.
- Intercom answer is disabled when no stream is configured; door action checks the button domain and availability.
- Added simulated and browser regression coverage.

## v0.6.3 — air, weather and metric fixes (public beta)
- Localized currency formatting with two decimal places and concise numeric metrics.
- Filter air-quality, humidity, PM2.5 and TVOC candidates in setup and the card editor; retain existing selections and suggest unique candidates.
- Home air metric follows the configured detail page via read-only Lovelace configuration; legacy generated air links are supported.
- Weather selection available in quick setup and weather-only header editor; single-weather fallback for existing headers.
- Regression tests for formatting, air filtering, linked overview and weather.

## v0.6.2 — quick setup / configurazione rapida (public beta)
- Quick setup is the default: essential home options, detected room tiles with collapsible details and optional feature settings.
- Full setup is available at every step without losing selections.
- Explicit energy suggestions fill only unique period-total candidates and preserve manual selections; review before saving.
- Automatic unique dashboard URL when available and single weather suggestion; optional robot/alarm suggestions only when enabled.
- Simulated and browser test coverage for the simplified flow.

## v0.6.1 — guided discovery / riconoscimento guidato (public beta)
- Room discovery prioritizes useful controls and ambient sensors, hides diagnostic/configuration entities by default, groups by physical device and keeps global search, categories and advanced visibility.
- Energy wizard: period tabs, unit-compatible candidates, search by device/name/area, suggested totals and multiple explicitly selected per-device sensors for each period and power. No automatic energy assignments or derived totals.
- Added simulated discovery, filtering and generated-configuration coverage in Italian and English.

## v0.6.0 — energy center / centro energia (public beta)
- Dedicated read-only, responsive Glass energy center with day/month summary, day/week/month/year selection, optional instantaneous power and per-device energy/cost/power groups.
- Optional Recorder interval statistics from a configured cumulative energy meter, with missing values and errors shown explicitly; no invented consumption or estimated cost.
- Guided setup generates the new energy card, with unit-filtered energy, cost, power and history selections. Existing appliances and dashboards are unchanged; see [migration instructions](docs/ENERGY.md).
- Node regression tests cover unit conversions, zero vs missing values, Recorder requests and errors, and wizard generation. Optional browser checks cover phone and tablet widths. Real Home Assistant validation remains pending.

## v0.5.2 — public beta / beta pubblica
- Room setup now shows all matching entities in the assigned area, not just preselected controls.
- Search spans the whole home by entity or device name, including entities without an assigned area; area labels and a dedicated unassigned filter make manual selection easier.
- Explicit area assignments are preserved; unrelated entities are never selected automatically.
- Regression checks cover inherited device areas, unassigned entities, hidden entities and category/selection filters. Live validation remains pending.

## v0.5.1 — public beta / beta pubblica
- Automatic Italian/English localization across the 17-card catalog and editors.
- Guided dashboard creation, room subviews, responsive layouts and colors.
- Compatible with existing `custom:ar-glass-universal-*` identifiers.
- Automated simulated checks; live validation and an independent household pilot remain pending.

## v0.5.0
- First automatic localization phase: setup, room, header and weather.

## v0.4.2
- Renamed project AR Glass Dashboard; retained legacy technical identifiers.

## v0.4.0–0.4.1
- Responsive layout and visual color selectors.

## v0.3.0–0.3.3
- Guided setup, separate dashboard generation and safe empty-dashboard replacement.

## Earlier versions
- Universal device cards and configurable dashboard templates.
