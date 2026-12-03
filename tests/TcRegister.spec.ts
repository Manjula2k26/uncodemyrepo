 import{test,expect} from '@playwright/test'
 import { HomePage } from '../pageobjects/HomePage'
 import { RegistrationPage } from '../pageobjects/RegistrationPage'

 test('registration',async({page})=>
{
     const homepage=new HomePage(page)
     await homepage.goTo()
     await homepage.clickOnRegisterLink()

     const registerpage=new RegistrationPage(page)
     await registerpage.registerUser('rave','peter','delhi','saket','110011','112233','1222','aa','jaava5','asdf')
      await registerpage.clickOnRegisterbutton()
      
})