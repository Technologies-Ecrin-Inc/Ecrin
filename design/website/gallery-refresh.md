# Homepage screenshots

The approved opening shows the Safe at rest. Wallet, Safe and Activity then show the balance, a waiting withdrawal and its expanded record. All eight WebPs match the 1170 × 2532 source PNGs in the bilingual 308-screen design handoff. These are illustrative balances.

The older design prototype differs from the deployed layout. The included patch targets the homepage files at e3a66223 so it preserves language routing, links, gesture handling and the existing fade. The separate phone-turn experiment is excluded.

## Integration for Claude

From the repository root, with the design handoff checked out, review and apply the patch to a working branch.

```sh
git apply --check design/website/gallery-refresh.patch
git apply design/website/gallery-refresh.patch
mkdir -p app/site/screens
cp -R design/website/screens/en design/website/screens/fr app/site/screens/
```

The patch changes both localized image preloads and updates the script and CSS versions. The captures already contain the status bar and home indicator. Only the bezel and Dynamic Island are separate.

Check the English and French hero, all three tabs, rapid reversal, language switching, reduced motion and one gesture per step. Check iOS Safari on hardware before release. No wallet code changes are needed.
