import {test} from '@playwright/test'
import path from 'path';

test("upload files", async({page}) => {
    // await page.goto("https://testautomationpractice.blogspot.com/");
    // await page.locator("#singleFileInput").setInputFiles("C:/Users/Hp/Downloads/Phase5.docx")
    // await page.getByRole("button", {name: "Upload Single File"}).click();
    // await page.locator('#multipleFilesInput').setInputFiles();
    // await page.getByRole("button", {name: "Upload Multiple Files"}).click();

    console.log(__dirname);
    // await page.locator('#singleFileInput').setInputFiles(path.join(__dirname, "uploadfiles.spec.js"))
    // await page.locator("#singleFileInput").setInputFiles(path.join(__dirname, "../uploadfiles/demo.txt"));

    await page.goto("https://demoqa.com/automation-practice-form");
    await page.locator('#uploadPicture').setInputFiles(path.join(__dirname, "../uploadfiles/demo.txt"))
})