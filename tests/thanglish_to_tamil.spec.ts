import { test, expect } from '@playwright/test';
import testCases from '../test_cases.json';

const TARGET_URL = 'https://tamil.changathi.com/';
const INPUT_SELECTOR = 'textarea#transliterateTextarea';

test.describe('Thanglish to Tamil Transliteration', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(TARGET_URL);
    });

    for (const tc of testCases) {
        if (tc.TC_ID === 'Pos_UI_0001') continue; // Handle UI test separately

        test(`${tc.TC_ID}: ${tc.Test_Case_Name}`, async ({ page }) => {
            // Clear input first (though beforeEach visits fresh page usually)
            await page.fill(INPUT_SELECTOR, '');

            // Type the input followed by a space to trigger conversion
            // For some negative cases or specific formatting, we might need to be careful
            // But adhering to the site behavior, 'Space' triggers it.

            const inputToType = tc.Input + ' ';
            await page.type(INPUT_SELECTOR, inputToType, { delay: 50 }); // Typing with slight delay to mimic user

            // Wait a moment for conversion
            await page.waitForTimeout(1000);

            // Get value
            const actualValue = await page.inputValue(INPUT_SELECTOR);
            const trimmedValue = actualValue.trim();

            // For Robustness/Negative tests, we might not have a perfect strict equality check 
            // if the system is unpredictable, but we will assert what we defined in JSON.
            // If the expected output in JSON is the Thanglish itself (e.g. email), we expect it to NOT change (or match expected).

            console.log(`Test: ${tc.TC_ID} | Input: "${tc.Input}" | Actual: "${trimmedValue}"`);

            // We expect the actual value to contain the expected output (trimming whitespace)
            // verify strict equality for positive cases
            expect(trimmedValue).toBe(tc.Expected_Output);
        });
    }

    test('Pos_UI_0001: Real-time output update', async ({ page }) => {
        await page.fill(INPUT_SELECTOR, '');
        const partialInput = 'Vanak';
        const expectedIntermediate = 'வணக்'; // Assuming partial conversion or at least input appears

        // Type slowly
        await page.keyboard.type('V', { delay: 200 });
        await page.keyboard.type('a', { delay: 200 });
        await page.keyboard.type('n', { delay: 200 });
        await page.keyboard.type('a', { delay: 200 });
        await page.keyboard.type('k', { delay: 200 });

        // Check that we can type
        const val = await page.inputValue(INPUT_SELECTOR);
        expect(val).toContain('Vanak'); // It might not convert until space is pressed, or converts partials.

        // Press space to convert
        await page.keyboard.press('Space');
        await page.waitForTimeout(500);
        const converted = await page.inputValue(INPUT_SELECTOR);
        expect(converted.trim()).toBe('வணக்'); // 'Vanak ' -> 'வணக்' (Example expectation)
    });

});
