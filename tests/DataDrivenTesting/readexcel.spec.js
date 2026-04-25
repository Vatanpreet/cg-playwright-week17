import {test} from '@playwright/test';
import excel from "exceljs";

test("reading the excel file", async() => {
    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx")
    let sheet = await book.getWorksheet("Sheet1");
    // let data = await sheet.getRow(1).getCell(1).value;
    let data = await sheet.getRow(1).getCell(1).toString();
    console.log(data);
})

test.only("excel 2", async({page}) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
    // let sheet = await book.getWorksheet("Sheet1");
    // for(let row=1; row<=sheet.actualRowCount; row++){
    //     for(let col=1; col<=sheet.actualColumnCount; col++){
    //         let data = await sheet.getRow(row).getCell(col).toString();
    //         console.log(data);
    //     }
    // }


    let sheet = await book.getWorksheet("Sheet2");
    for(let row=1; row<=sheet.actualRowCount; row++){
        let url = sheet.getRow(row).getCell(1).toString();
        let usn = sheet.getRow(row).getCell(2).toString();
        let pwd = sheet.getRow(row).getCell(3).toString();

        await page.goto(url);
        await page.locator('input#username').fill(usn);
        await page.locator('input#password').fill(pwd);
        await page.locator('.btn').click();
    }


})