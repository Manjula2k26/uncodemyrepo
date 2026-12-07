import { expect, Expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage'
import { OpenAccountPage } from '../pageobjects/OpenAccountPage'
import { HomePage } from '../pageobjects/HomePage'
import { customtest as test} from "../fixture/testfixture";
import { RegistrationPage } from '../pageobjects/RegistrationPage'

test('open account @sanity', async ({ page, testdataForregistration }) => {
      const loginpage = new LoginPage(page)
      const openaccountPage = new OpenAccountPage(page)
      const registerpage = new RegistrationPage(page)

      const homepage = new HomePage(page)
      await homepage.goTo()
      await homepage.clickOnRegisterLink()

     
      await registerpage.registerUser('rave', 'peter', 'delhi', 'saket', '110011', '112233', '1222', '22222','mina10', 'quk', 'quk')
      await registerpage.clickOnRegisterbutton()
      await expect(page.locator('p').filter({hasText:'Your account was created successfully. You are now logged in.'})).toHaveText('Your account was created successfully. You are now logged in.')
      // await loginpage.loginToApplication(testdataForregistration.username, testdataForregistration.password)
      // await loginpage.clickOnloginbutton()

      await openaccountPage.clickOnCreateAccountlink()
      await openaccountPage.selectAccountType()
      await expect(openaccountPage.depositAmount).toBeVisible()
      await expect(openaccountPage.depositAmount).not.toBeEmpty()
      //await openaccountPage.addDepositAmout()
      await openaccountPage.clickopenAccountButton()
      await expect(page.getByRole('heading', {name: 'Account Opened!'})).toHaveText("Account Opened!")
      await expect(openaccountPage.accountOpenSuccessMessage).toHaveText('Congratulations, your account is now open.')



})