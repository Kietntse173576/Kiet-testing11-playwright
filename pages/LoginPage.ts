import { Locator, Page } from "@playwright/test";


export class LoginPage {
    // define các locator: userInput, passwordInput, loginBtn
    readonly page: Page // page object giúp tương tác với trang web
    readonly userNameInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator

    constructor(page: Page) {
        this.page = page

        //truyền xpath vào 
        this.userNameInput = page.locator("input[name='username']")
        this.passwordInput = page.locator("input[name='password']")
        this.loginButton = page.locator("button[type='submit']")
    }

    // define các step test
    // async login(username: string, password: string): Promise<void> {
    //     // đợi load trang web thành công
    //     await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", {
    //         waitUntil: 'domcontentloaded', //đợi đến khi hoàn thành xong việc load trang web
    //         timeout: 80000
    //     })

    //     await this.userNameInput.fill(username)

    //     await this.passwordInput.fill(password)

    //     await this.loginButton.click()
    // }

    async login(username: string, password: string): Promise<void> {
            //đợi load trang web thành công
        await this.page.goto("https://opensource-demo.orangehrmlive.com/", {
            waitUntil: "load",
            timeout: 80000
        })
    
        await this.page.waitForSelector("input[name='username']", { timeout: 60000 })
    
        await this.userNameInput.fill(username)
    
        await this.passwordInput.fill(password)
    
        await this.loginButton.click()
    }
    //check login thành công 
    async isLoginSuccessfull(): Promise<boolean> {
        try {
            await this.page.waitForURL(/.*dashboard/, {timeout: 4000})
            return true
        } catch (error) {
            return false
        }
    }
}