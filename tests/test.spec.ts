import {test, expect} from '@playwright/test'

test ('test', async({ page }) => {
await page.goto('http://localhost:5173/');
await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('The todo!');
await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toHaveValue('');

})