import {test, expect} from '@playwright/test';
import excel from "exceljs";

test('flipkart', async({page, context}) => {
    await page.goto("https://www.flipkart.com/");
    await expect(page).toHaveTitle(/Shopping/);

    await expect(page).toHaveURL(/flipkart/);
    await expect(page.locator('//div[text()="Home"]')).toBeVisible();
    await page.locator('._3n8fna1co._3n8fna10j._3n8fnaod._3n8fna1._3n8fnac7._1i2djtb9._1i2djtk9._1i2djtir._1i2djtja').first().click();
    await page.locator('//div[text()="4★ & above"]').click();
    await page.locator('//div[text()="Price -- Low to High"]').click();

    const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.locator('(//div[@class="RGLWAk"])[5]').click()
    ]);

    let productName = await newPage.locator('//h1[@class="v1zwn21l v1zwn26 _1psv1zeb9 _1psv1ze0"]').innerText();
    expect(productName).not.toBeNull();

    let productPrice = await newPage.locator('//div[@class="v1zwn21l v1zwn20 _1psv1zeb9 _1psv1ze0"]').innerText();

    console.log(productName);
    console.log(productPrice);


    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
    let sheet = await book.getWorksheet("FlipkartWorksheet");

    sheet.getRow(1).getCell(1).value = "Product Name";
    sheet.getRow(1).getCell(2).value = productName;

    sheet.getRow(2).getCell(1).value = "Product Price";
    sheet.getRow(2).getCell(2).value = productPrice;

    await book.xlsx.writeFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");

})