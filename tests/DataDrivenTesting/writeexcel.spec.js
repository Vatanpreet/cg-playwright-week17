import {test} from '@playwright/test';
import excel from "exceljs";

test("reading the excel file", async() => {
    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
    let sheet = await book.getWorksheet("Sheet3");

    if(!sheet){
        sheet = await book.addWorksheet("Sheet3");
    }
    sheet.getRow(1).getCell(1).value="hello";
    await book.xlsx.writeFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
})


// test.only("Writing amazond data", async({page}) => {
//     let book = new excel.Workbook();
//     await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
//     let amazonsheet = await book.getWorksheet("sheet4");
//     if(!amazonsheet){
//         amazonsheet = await book.addWorksheet("sheet4");
//     }

//     amazonsheet.getRow(1).getCell(1).value = "mobile";
//     amazonsheet.getRow(2).getCell(1).value = "shoes";
//     amazonsheet.getRow(3).getCell(1).value = "lipstick";
//     amazonsheet.getRow(4).getCell(1).value = "blush";

//     await book.xlsx.writeFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
// })


// test.only("Fetching amazon data", async({page}) => {
//     let book = new excel.Workbook();
//     await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
//     let amazonsheet = await book.getWorksheet("sheet4");

//     for(let row=1; row<=amazonsheet.actualRowCount; row++){
//         await page.goto("https://www.amazon.in/");
//         let tosearchitem = amazonsheet.getRow(row).getCell(1).value;
//         await page.locator('input#twotabsearchtextbox').fill(tosearchitem);
//         await page.locator('//div[@class="s-suggestion-container"]').first().waitFor();
//         let alldata = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();
//         console.log(alldata);

//         for(let col=2; col<=alldata.length; col++){
//             amazonsheet.getRow(row).getCell(col).value = alldata[col-1];
//         }
//     }


//     await book.xlsx.writeFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
// })


test.only("diagonal data", async({page}) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
    let amazonsheet = await book.getWorksheet("sheet4");

    for(let row=1; row<=amazonsheet.actualRowCount; row++){
        await page.goto("https://www.amazon.in/");
        let tosearchitem = amazonsheet.getRow(row).getCell(1).value;
        await page.locator('input#twotabsearchtextbox').fill(tosearchitem);
        await page.locator('//div[@class="s-suggestion-container"]').first().waitFor();
        let alldata = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();
        console.log(alldata);

        let newsheet = await book.addWorksheet(`newSheet${row}`)

        for(let col=1; col<=alldata.length; col++){
            newsheet.getRow(col).getCell(col).value = alldata[col];
        }
    }


    await book.xlsx.writeFile("C:/Users/Hp/Desktop/Playwright/DDT/excel1.xlsx");
})






