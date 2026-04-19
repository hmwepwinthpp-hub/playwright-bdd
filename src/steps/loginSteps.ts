import {Given , When , Then , Before , After} from "@cucumber/cucumber"
import {expect } from '@playwright/test'
import {page } from '../../browserSetup';
import { LoginPage } from "../page-objects/login-page.pom";

let loginPage : LoginPage

Given ("the user on the login page", async function(){
    loginPage = new LoginPage (page);
    await loginPage.goto();

});

When ("the user enter a valid email and password", async function(){
        await loginPage.emailLocator.fill("test@example.com");
        await loginPage.passwordLocator.fill("pass123");
})

Then("the user should see their email and password in the URL", async function(){
    await loginPage.signInButtonLocator.click();
    await expect(page).toHaveURL(/test%40example.com/);
    await expect(page).toHaveURL(/pass123/);
})