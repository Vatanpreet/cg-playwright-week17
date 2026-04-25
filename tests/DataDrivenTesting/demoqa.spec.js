import { test } from '@playwright/test';
import data from 'C:/Users/Hp/Desktop/Playwright/DDT/jsondata.json';

test('demoqa - valid data', async ({ page }) => {

    for (let user of data.valid) {

        await page.goto('https://demoqa.com/automation-practice-form');

        await page.locator('#firstName').fill(user.firstName);
        await page.locator('#lastName').fill(user.lastName);
        await page.locator('#userEmail').fill(user.email);
        await page.locator(`//input[@value="${user.gender}"]`).check();
        await page.locator('#userNumber').fill(user.mobile);
        await page.locator('#dateOfBirthInput').fill(user.dob);

        if (user.subjects.length > 0) {
            await page.locator('#subjectsInput').click();
            for (const subject of user.subjects) {
                await page.keyboard.type(subject);
                await page.keyboard.press('Tab');
            }
        }

        for (const hobby of user.hobbies) {
            await page.locator(`//label[text()="${hobby}"]/preceding-sibling::input`).check();
        }

        await page.getByPlaceholder('Current Address').fill(user.address);

        await page.locator('#state').click();
        await page.getByText(user.state).click();

        await page.locator('#city').click();
        await page.getByText(user.city).click();

        await page.keyboard.press('Enter');

        console.log("Valid data submitted");
    }
});


test('demoqa - invalid data', async ({ page }) => {

    for (let user of data.invalid) {

        await page.goto('https://demoqa.com/automation-practice-form');

        if (user.firstName)
            await page.locator('#firstName').fill(user.firstName);

        if (user.lastName)
            await page.locator('#lastName').fill(user.lastName);

        if (user.email)
            await page.locator('#userEmail').fill(user.email);

        if (user.gender)
            await page.locator(`//input[@value="${user.gender}"]`).check();

        if (user.mobile)
            await page.locator('#userNumber').fill(user.mobile);

        await page.locator('#dateOfBirthInput').fill(user.dob);

        if (user.subjects.length > 0) {
            await page.locator('#subjectsInput').click();
            for (const subject of user.subjects) {
                await page.keyboard.type(subject);
                await page.keyboard.press('Tab');
            }
        }

        for (const hobby of user.hobbies) {
            await page.locator(`//label[text()="${hobby}"]/preceding-sibling::input`).check();
        }

        if (user.address)
            await page.getByPlaceholder('Current Address').fill(user.address);

        await page.locator('#state').click();
        await page.getByText(user.state).click();

        await page.locator('#city').click();
        await page.getByText(user.city).click();

        await page.keyboard.press('Enter');

        console.log("Invalid data submitted");
    }
});