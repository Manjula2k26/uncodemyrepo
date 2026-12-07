
import { POManager } from '../pageobjects/POManager'
import { customtest as test,expect } from '../fixture/testfixture'


  test.describe.parallel('tcCombine test',()=>
{


    test('@sanityregistration', async ({ page, testdataForregistration }) => {
        const pomanger = new POManager(page)
        const homepage = pomanger.getHomePage()
        await homepage.goTo()
        await homepage.clickOnRegisterLink()
        

        const registerpage = pomanger.getRegistrationPage()
        await registerpage.registerUser(
             testdataForregistration.firstname,
             testdataForregistration.lastname,
             testdataForregistration.address,
             testdataForregistration.city,
             testdataForregistration.state,
             testdataForregistration.zipcode,
             testdataForregistration.phonenumber,
             testdataForregistration.ssn,
              testdataForregistration.username,
             testdataForregistration.password,
             testdataForregistration.confirmpassword)
        await registerpage.clickOnRegisterbutton()

    })

     test('@regressionlogin',async({page,testdataForregistration})=>
{
      const pomanager=new POManager(page)
      const homepage=  pomanager.getHomePage()
        await homepage.goTo()

     const loginpage=pomanager.getLoginPage()
      await loginpage.loginToApplication(testdataForregistration.username,testdataForregistration.password)

      await loginpage.clickOnloginbutton()
})


test('open account @sanity', async ({ page, testdataForregistration }) => {
      
        const pomanger = new POManager(page)
        const openaccountPage = pomanger.getOpenAccountPage()

         const homepage = pomanger.getHomePage()
        await homepage.goTo()
        await homepage.clickOnRegisterLink()
        

        const registerpage = pomanger.getRegistrationPage()
        await registerpage.registerUser(
             testdataForregistration.firstname,
             testdataForregistration.lastname,
             testdataForregistration.address,
             testdataForregistration.city,
             testdataForregistration.state,
             testdataForregistration.zipcode,
             testdataForregistration.phonenumber,
             testdataForregistration.ssn,
              testdataForregistration.username,
             testdataForregistration.password,
            testdataForregistration.confirmpassword)
        await registerpage.clickOnRegisterbutton()
   
              // const homepage1=  pomanager.getHomePage()
        await homepage.goTo()

     const loginpage=pomanger.getLoginPage()
      await loginpage.loginToApplication(testdataForregistration.username,testdataForregistration.password)

      await loginpage.clickOnloginbutton()
     
   
     // await expect(page.locator('p').filter({hasText:'Your account was created successfully. You are now logged in.'})).toHaveText('Your account was created successfully. You are now logged in.')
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

})