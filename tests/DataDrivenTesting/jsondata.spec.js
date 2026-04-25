import {test} from '@playwright/test';
import fs from "fs";
import testdata from 'C:/Users/Hp/Desktop/Playwright/DDT/jsondata.json'


let data = fs.readFileSync('C:/Users/Hp/Desktop/Playwright/DDT/jsondata.json')
let datafile = JSON.parse(data);
test('json data', async() => {
    // console.log(testdata);
    console.log(datafile.key);

    // data.forEach(d=>{
    //     console.log(d.greet)
    // })
})

test.only("for application", async({page}) => {
    for(let d of data.valid){
        await page.goto(d.url);
        await page.locator('input#username').fill(d.username);
        await page.locator('input#password').fill(d.password);
        await page.locator('.btn').click();
    }
})



