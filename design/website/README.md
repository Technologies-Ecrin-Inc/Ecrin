# Ecrin homepage concept

Open index.html in a browser from the repository checkout. Open mobile.html to try the same page in a 390 × 844 viewport. Use FR or EN to switch languages. No build step is needed. The typefaces load from the existing app/fonts folder.

## Review path

1. Start at the blue Safe. The dial introduces the withdrawal delay.
2. Scroll through the four chapters of the dark scene, or select a chapter directly. Short viewports and reduced motion use the controls without pinning the scene.
3. Explore the Wallet, Safe setup and Activity captures. Try the Safe jumps to a separate interactive withdrawal with a countdown, confirmation and replay.
4. Change the delay in the nighttime example. Check the protection details, the testnet rescue key, the FAQ and the platform picker.

The demo uses fictional values. No wallet connection, signatures, transactions or storage. Links outside the prototype lead to real destinations. The rescue key is in testing. Public beta · Code not audited.

## Handoff

Keep the first screen readable independently of motion. Preserve reduced motion, manual story controls, the trusted-address exception and the distinction between cancelling a waiting withdrawal and reversing a completed transfer. Keep the phone frame out of production.

style.css contains the responsive dimensions and timing. site.js pairs English and French strings with each interaction. coins.js contains inline icons from the wallet.

## Media provenance

The hero uses the original 1440 px frame 86. The scroll sequence uses 960 px frames 0 through 100 throughout, with stops at 0, 50, 86 and 100. Playback follows scrolling or chapter selection only. The time and testnet sections reuse stills 220 and 100 as illustrations. The film captions explain an example, not a transaction receipt.

The iPhone bezel and Dynamic Island surround genuine captures. The gallery uses the English and French demo captures 1-home2, 3-protect and 2-activity in store/screenshots/ios-6.9. CSS frames the original screens without the surrounding store headlines. These are archived marketing captures. Check them against the release build before publication.
