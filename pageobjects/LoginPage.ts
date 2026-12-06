 import {Page,Locator} from '@playwright/test'
 export class LoginPage
 {
       private page:Page
       private UserName:Locator
       private Password:Locator
       private loginButton:Locator

       constructor(page:Page)
       {
         this.page=page
         this.UserName= page.locator("//input[@name='username']")
         this.Password= page.locator('[name="password"]')
         this.loginButton=page.locator("//input[@value='Log In']")
       }

       async loginToApplication(username:string,password:string)
       {
         await this.UserName.fill(username)
         await this.Password.fill(password)
       }

       async clickOnloginbutton()
       {
         await this.loginButton.click()
       }

       
 }