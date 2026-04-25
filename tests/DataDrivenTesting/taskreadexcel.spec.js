import {test} from '@playwright/test';
import excel from "exceljs";

test("reading the excel file", async({page, context}) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx")
    let sheet = await book.getWorksheet("Sheet5");

    
    
    for(let row=1; row<=sheet.actualRowCount; row++){
        let x = sheet.getRow(row).getCell(1).toString();
        console.log(x);
        await page.goto("https://www.amazon.in/");
        await page.locator('//input[@id="twotabsearchtextbox"]').fill(x);
        await page.locator('//input[@id="nav-search-submit-button"]').click();

        
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.locator('//img[@class="s-image"]').first().click()
        ]);

        let productName = await newPage.locator('//span[@id="productTitle"]').innerText();
        let productPrice = await newPage.locator('//span[@class="a-price-symbol"]').first().innerText();
        let productRating = await newPage.locator('//a[@class="a-popover-trigger a-declarative mvt-cm-cr-review-stars-mini-popover"]/span').first().innerText();
        console.log(productName);
        console.log(productPrice);
        console.log(productRating);

        await newPage.close();
    }


})