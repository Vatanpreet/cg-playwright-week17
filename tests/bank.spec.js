import {test, expect} from '@playwright/test';

test("bank", async({page}) => {
    await page.goto("https://www.globalsqa.com/angularJs-protractor/BankingProject/");
    await page.locator('//button[text()="Home"]').click();
    await page.locator('//button[text()="Bank Manager Login"]').click();
    await page.locator('//button[@ng-class="btnClass1"]').click();
    await page.locator('//input[@placeholder="First Name"]').fill("Tanny");
    await page.locator('//input[@placeholder="Last Name"]').fill("Harry");
    await page.locator('//input[@placeholder="Post Code"]').fill("148030");
    await page.locator('//button[text()="Add Customer"]').click();

    page.once("dialog", async(d) => {
        let message = await d.message();
        console.log(message);
        await d.accept();
    })

    await page.locator('//button[@ng-class="btnClass2"]').click();
    await page.locator('//select[@id="userSelect"]').selectOption("Tanny Harry");
    await page.locator('//select[@id="currency"]').selectOption("Rupee");
    await page.locator('//button[text()="Process"]').click();

    page.once("dialog", async(d) => {
        let message = await d.message();
        console.log(message);
        await d.accept();
    })

    await page.locator('//button[text()="Home"]').click();
    await page.locator('//button[text()="Customer Login"]').click();
    await page.locator('//select[@id="userSelect"]').selectOption("Tanny Harry");
    await page.locator('//button[text()="Login"]').click();

    await page.locator('//button[@ng-class="btnClass2"]').click();
    await page.locator('//input[@placeholder="amount"]').fill('2000');
    await page.locator('//button[text()="Deposit"]').click();

    await page.locator('//button[@ng-class="btnClass3"]').click();
    await page.locator('//input[@placeholder="amount"]').fill('500');
    await page.locator('//button[text()="Withdraw"]').click();

    

})