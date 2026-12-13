import {test, expect} from '@playwright/test';
import path from 'path';

const file = "Testing txt.txt";
const filepath = path.resolve(`C:/Users/l.saldana/Documents/Colliers/Test Documents/${file}`);


const {chronium} = require('playwright');
test('test u2', async () =>{

    (async ()=>{
        const browser = await chronium.launch({
        headless: false
        });

        const page = await browser.newPage();


        await page.goto('https://the-internet.herokuapp.com/');
        await expect(page.getByRole("heading", {name: 'Welcome to the-internet'})).toBeVisible(); 
        await page.getByRole('link', {name: 'File Upload'}).click();

        await expect(page.getByRole("heading", {name: 'File Uploader'})).toBeVisible(); 
        await page.locator('#file-upload').click();
        await page.locator('#file-upload').setInputFiles(filepath);

        await page.locator('#file-submit').click();
        await expect(page.locator('#uploaded-files')).toHaveText(file);

        await browser.close();
    })();

    
});