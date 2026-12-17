// in a spec

import { test } from '../fixtures/sites.js';


test.describe(() => {
  test.use({ module: 'hr' });
  test('...', async ({ page }) => 
    { 
        await page.goto('/login'); 
    });
});