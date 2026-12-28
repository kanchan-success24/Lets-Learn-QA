
import {test, expect} from '@playwright/test';

test('autosuggest', async ({page}) =>{


    await page.goto('https://www.youtube.com/');

    await page.locator(`//input[@name="search_query"]`).fill('punjabi song');

    await page.waitForTimeout(3000);

// Get all suggestion elements.
    const allsuggestions = page.locator('.ytSuggestionComponentLeftContainer');
// Count how many suggestion elements exist.
    const count = await allsuggestions.count();

// Loop through each suggestion and log/check its text.
    for (let i = 0; i < count; i++) {
// Get the text of the current suggestion.
        const text = await allsuggestions.nth(i).textContent();
// Log the text of the current suggestion.
        console.log(text);
// Check that the current suggestion text contains 'punjabi'.
        expect(text).toContain('punjabi');

    }


})