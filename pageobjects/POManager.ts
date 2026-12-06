import{Page} from '@playwright/test'
import {HomePage} from './HomePage'
import {RegistrationPage} from './RegistrationPage'
import {LoginPage} from './LoginPage'
import { OpenAccountPage } from './OpenAccountPage'

export class POManager
{
     private page:Page
     private homepage:HomePage
     private registerpage:RegistrationPage
     private loginpage:LoginPage
     private openAccountPage:OpenAccountPage

     constructor (page:Page)
     {
         this.page=page
         this.homepage=new HomePage(this.page)
         this.registerpage=new RegistrationPage(this.page)
         this.loginpage=new LoginPage(this.page)
         this.openAccountPage= new OpenAccountPage(this.page)
     }

     getHomePage()
     {
        return this.homepage
     }

     getRegistrationPage()
     {
         return this.registerpage
     }

     getLoginPage()
     {
         return this.loginpage
     }

     getOpenAccountPage()
     {
        return this.openAccountPage
     }
}