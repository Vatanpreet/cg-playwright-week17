import {test} from '@playwright/test';

test('dialogs handling', async({page}) => {
    page.on("dialog", (d) => {
        d.accept();
    })

    page.on("dialog", (d) => {
        if(d.type() == "alert"){
            d.accept();
            console.log(d.message());
        }
        else if(d.type() == "confirm"){
            d.dismiss();
        }
        else{
            d.accept("tom");
        }
    })

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.getByRole("button", {name: 'Confirmation Alert'}).click();
})