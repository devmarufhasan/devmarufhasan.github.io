# App preview assets

The original, unmodified WebP screenshots were downloaded from the public Apple App Store listing for Meal & Expense Tracker:
https://apps.apple.com/us/app/meal-expense-tracker/id6834280497

- `app-overview.webp`: English iPhone screenshot 1 (meal group dashboard).
- `app-meals.webp`: English iPhone screenshot 2 (meal planner).
- `app-expenses.webp`: English iPhone screenshot 5 (month-end settlement), retained as an alternate preview.

The landing page uses CSS clipping to show the actual app UI inside the phone previews. It does not reconstruct or invent the UI. The sample balances and meal data are part of the published screenshots.

## Bengali landing-page previews

The page now uses `app-overview-bn.webp` and `app-meals-bn.webp`, optimized from the app repository’s actual Bengali iPhone captures:

- `store-listing/ios-src/captures/bangla/home.png`
- `store-listing/ios-src/captures/bangla/meals.png`

Both were resized proportionally from 1206 × 2622 to 600 × 1305 and encoded as WebP at quality 88. No UI text was synthesized or replaced. CSS displays the complete screenshots inside a uniform device border. English assets remain unused alternatives.
