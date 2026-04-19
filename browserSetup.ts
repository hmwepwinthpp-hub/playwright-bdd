import { Before , After} from "@cucumber/cucumber"
import {chromium , expect , Page , Browser} from '@playwright/test'

let browser : Browser
let page : Page

Before (async()=> {
    browser = await chromium.launch({ headless: false }); // launch browser
    const context = await browser.newContext();
    page = await browser.newPage(); // open new tab
});

After (async()=> {
    await browser.close();
});

export {page};