// Store destinations are configured here. HTML includes matching fallbacks so
// downloads still work if JavaScript is disabled or fails to load.
const APP_STORE_URL = 'https://apps.apple.com/us/app/meal-expense-tracker/id6834280497';
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.mdmarufhasan.mealandexpensemanager';

for (const link of document.querySelectorAll('[data-store]')) {
  link.href = link.dataset.store === 'apple' ? APP_STORE_URL : GOOGLE_PLAY_URL;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
