# Ecrin email design for Claude

Open any en/ or fr/ HTML file with assets/ beside those directories. The phone and desktop folders contain 2× PNG captures. Email captures end at the bottom of the message. Web captures show a 740 px viewport. All links are inert. Addresses, values and delays illustrate layout only.

## Integration

- Apply the layout to emailPage, emailFrom and page in worker/hub.js after visual approval. Preserve the sender Ecrin Alerts <alerts@ecrinprotocol.app>, localized subjects, escaped dynamic text, token handling, link destinations and existing confirmation and unsubscribe flows. Keep the unsubscribe POST behind its confirmation page.
- Map confirm to the opt-in email. Withdrawal and rule show urgent actions. Show Freeze Safe only when the worker supplies that action. Kept, protected and released illustrate the standard Open Ecrin fallback. Enabled, expired, unsubscribe and unsubscribed are web pages.
- Keep the early access and audit disclosure on every email. The unsubscribe link goes on event emails only.
- The brief uses “Cancel” where the server uses “Cancel it”. Mockups follow the brief. Keep server-owned copy at integration, including the full conditional sentence about freezing where applicable. The extra expired-link sample reflects the English fallback in the source reviewed. Supply approved French text for that state when available.
- Host transparent PNGs on ecrinprotocol.app and use absolute HTTPS URLs. Replace all #preview links with existing destinations or form controls as appropriate. Keep text and actions live when images are blocked.

## Visual specification

| Element | Value |
|---|---|
| Background and card | #060E27 and #0C1940 |
| Card | 576 px maximum, 22 px radius, 1 px #223460 border |
| Outer spacing | 16 px vertical, 10 px horizontal |
| Inner spacing | 9 px top, 6% horizontal, 26 px bottom |
| Headline | 29/34 px, 600, tracking −0.9 px, #F8FAFF |
| Body | 16/24 px, #C7D2EC, addresses #FFFFFF bold |
| Helper and footer | 14/21 and 13/20 px, #A5B6DB, divider #29395E |
| Actions | 16/20 px, 600, 50 px high, 26 px radius, 10 px between buttons |
| Confirm | #3056ED with #FFFFFF |
| Cancel | #F7F9FF with #0A173A |
| Secondary | #203565 with #F8FAFF |
| Status accents | #FFCB79 waiting, #76E9C1 confirmed positive, #9DBBFF neutral |

Use system fonts in the order Apple system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif. Keep the single-column inline tables and solid background fills. Square corners are acceptable in classic Outlook.

Use ecrin@2x.png at 124 × 36 px with alt text Ecrin. The separate diamond is 30 × 36 px. Ink versions are for light backgrounds. Header symbols are 208 × 208 px transparent files shown at 76 × 76 px with empty alt text. The glow is baked into the symbol.

## Verification

Local Chromium checks covered 19 layouts at 320, 360, 390, 430, 600, 800 and 1440 px. No horizontal overflow. Primary action heights met 44 px. With the supplied copy, the bottom of Cancel was at most 316 px from the withdrawal message top and 340 px for rule changes. These measurements exclude inbox controls. Additional checks at 320 and 390 px used unavailable images and a long sample address.

Before release, test actual messages in Gmail, Apple Mail and Outlook in light and dark modes. Check automatic inversion, blocked images, large system text, the longest live French strings and the first visible screen with sender controls. Verify the correct network actions, link expiry and unsubscribe confirmation using test accounts. No messages have been sent.

## Quick review

| Confirm alerts | Withdrawal requested | Withdrawal cancelled |
|---|---|---|
| ![Confirm alerts](phone/en-confirm.png) | ![Withdrawal request](phone/en-withdrawal.png) | ![Withdrawal kept in Safe](phone/en-kept.png) |
| ![Confirmez vos alertes](phone/fr-confirm.png) | ![Retrait lancé](phone/fr-withdrawal.png) | ![Retrait annulé](phone/fr-kept.png) |

[All mobile captures](phone/) · [All desktop captures](desktop/) · [English markup](en/) · [French markup](fr/) · [PNG assets](assets/)
