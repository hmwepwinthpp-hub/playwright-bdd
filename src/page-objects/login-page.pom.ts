import { Locator, Page } from 'playwright'

export class LoginPage {
    readonly emailLocator : Locator
    readonly passwordLocator : Locator
    readonly signInButtonLocator : Locator
    readonly page : Page

    constructor(page : Page) {
        this.emailLocator = page.getByRole('textbox', {name : 'Email'})
        this.passwordLocator = page.getByRole('textbox', {name : 'Password'})
        this.signInButtonLocator = page.getByRole('button',{name : 'Sign in'});
        this.page = page;
    }

    async login ( email : string , password : string){
            await this.emailLocator.fill(email);
            await this.passwordLocator.fill(password);
            await this.signInButtonLocator.click();
    }

        async goto (){
            await this.page.goto("https://binaryville.com/account/");
    }
}