# Ecrin homepage concept

Open index.html in a browser from the repository checkout. Open mobile.html to try the same page in a 390 × 844 viewport. Use FR or EN to switch languages. No build step is needed. The typefaces load from the existing app/fonts folder.

## Review path

1. The opening shows the localized Safe capture. Get Ecrin opens the platform picker.
2. Scroll through the glass diamond scene. A point of light approaches, waits and returns after cancellation. The four chapter buttons allow direct selection. Reduced motion and short viewports use the buttons without pinning. The scene explains a 300 USDC request. The countdown never releases funds automatically.
3. Scroll through Wallet, Safe and Activity or tap their names. The handset itself is passive. Try the Safe jumps to a simulated 850 USDC withdrawal to Alex. Compare the last two digits, then cancel, confirm and replay.
4. Compare the three delays six hours after a simulated request. The timeline shows 18, 66 or 162 hours remaining. Try Cancel and Replay. This example uses a 120 USDC withdrawal. Changing the delay resets the example.
5. In Protection, tap or use the keyboard to choose any rule and compare outcomes. Scrolling should pass directly through to the rescue card without changing the selection. When adapting app/site, also exclude protection from any wheel or snap handling.
6. The blue-framed rescue card has twelve empty lines. It is an illustration only. Keep the testnet label, seven-day wait and key limitations visible.

The demo uses fictional values. No wallet connection, signatures, transactions or storage. Links outside the prototype lead to real destinations. The rescue key is in testing. Public beta · Code not audited.

## Handoff

Keep the first screen readable independently of motion. Preserve reduced motion, direct navigation, the trusted-address exception and the distinction between cancelling a waiting withdrawal and reversing a completed transfer. The handset belongs in the gallery. The outer viewport in mobile.html is only for review.

style.css contains the responsive dimensions and timing. site.js pairs English and French strings with each interaction. coins.js contains inline icons from the wallet.

When integrating, retain production’s localized Safe captures and existing language routing. Remove the old film preload, filmSpot, glideTo and wheel/touch interception including quietUntil. Use one gesture handler for How it works, The app and the delay comparison. Retain native scrolling elsewhere. In-page links fade out for 140 ms, move directly to the target and fade in for 340 ms. Reduced motion skips both fades. Check touch inertia on a physical iPhone.

## Media provenance

The phone enters over 1450 ms. The story projects the nested Safe outlines on a transparent canvas. One reflection crosses the rim as the withdrawal moves. On all three pinned sections, each wheel burst, vertical swipe or arrow key selects the adjacent step. At the bounds, the next outward gesture scrolls the page. Wheel events within 110 ms in the same direction count as one burst. The 780 ms movement retargets from the current position. Captions settle over 340 ms, even if scrolling stops at a boundary. No film frames are loaded. The timeline marker glides to the elapsed fraction over 1000 ms. The paper card uses CSS and inline SVG. The chapter captions explain an example, not a transaction receipt.

The iPhone bezel and Dynamic Island surround genuine captures. The gallery uses the English and French demo captures 1-home2 and 2-activity in store/screenshots/ios-6.9. CSS frames the original screens without the surrounding store headlines. The hero and gallery use app/site/safe-en.jpg and app/site/safe-fr.jpg. Treat these as separate examples, not a continuous account history.

The hero uses the height remaining after the introduction on compact phones. The gallery groups the title, selector, caption, device and demo link into one mobile panel. Below 540 px in height, use the unpinned controls. Very short windows scroll naturally.

The gallery fades to navy over 210 ms, swaps captures at zero opacity and settles over 380 ms. Only one screen is visible at a time. A new tap retargets the transition from its current opacity. The captures occupy 94% of the available width, with extra clearance below the Dynamic Island. Both three-step sections use 144svh of travel. Protection stays manual. Test iOS Safari touch inertia and dynamic browser bars on hardware before release.


