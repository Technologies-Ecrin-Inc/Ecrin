# Ecrin homepage concept

Open index.html in a browser from the repository checkout. Open mobile.html to try the same page in a 390 × 844 viewport. Use FR or EN to switch languages. No build step is needed. The typefaces load from the existing app/fonts folder.

## Review path

1. Start at the blue Safe. The dial introduces the withdrawal delay.
2. Scroll to the dark scene and press Play, or move between the four chapters manually.
3. Explore the Wallet and Safe views. They are illustrations. Try the Safe jumps to a separate interactive withdrawal with a countdown, confirmation and replay.
4. Change the delay in the nighttime example. Check the protection details, the testnet rescue key, the FAQ and the platform picker.

The demo uses fictional values. No wallet connection, signatures, transactions or storage. Links outside the prototype lead to real destinations. The rescue key is in testing. Public beta · Code not audited.

## Handoff

Keep the first screen readable independently of motion. Preserve reduced motion, manual story controls, the trusted-address exception and the distinction between cancelling a waiting withdrawal and reversing a completed transfer. Keep the phone frame out of production.

style.css contains the responsive dimensions and timing. site.js pairs English and French strings with each interaction. safe.png is the transparent hero render. coins.js contains inline icons from the wallet for offline viewing.
