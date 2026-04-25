import {test} from '@playwright/test'

test("", async ({page}) => {
    // await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    // await page.locator('//div[text()="Mobile Charger"]').hover();
    // await page.mouse.down();
    // await page.locator('//div[text()="Mobile Accessories"]/parent::div').hover();
    // await page.mouse.up();

    // await page.goto("https://ui.vision/demo/webtest/frames/");
    // await page.locator('//input[@name="mytext1"]').fill("Hi");

    // let frame2 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'})
    // await frame2.locator('[name="mytext2"]').fill("Hi");

    // let iframe = await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'})
    // await iframe.locator('(//div[@class="AB7Lab Id5V1"])[2]').fill("hellooooo");
    
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('//button[@id="alertBtn"]').click();
    // await page.locator('//button[text()="OK"]').click();
})

//frame() --> name, url
//frameLocator() --> locate the frame
//await page.frameLocator()
