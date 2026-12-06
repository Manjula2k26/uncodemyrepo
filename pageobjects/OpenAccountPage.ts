import {Page, Locator} from '@playwright/test'

export class OpenAccountPage{
    private page:Page
    private openNewAccountLink:Locator
    private accountTypedropdown: Locator
    public depositAmount:Locator
    private openAccountButton:Locator
    readonly accountOpenSuccessMessage:Locator

    constructor(page:Page)
    {
        this.page=page
        this.openNewAccountLink=page.getByRole('link', {name: 'Open New Account'})
        this.accountTypedropdown=this.page.locator('#type') 
        this.depositAmount=this.page.locator("#fromAccountId")
        this.openAccountButton= page.getByRole('button',{name:'Open New Account'})
        this.accountOpenSuccessMessage=page.locator("//div[@id='openAccountResult']/p").filter({hasText: 'Congratulations, your account is now open.'})
    }


    // async accountOpenSuccessMessage()
    // {
    //     this.accountOpenSuccessMessage
    // }
    async clickOnCreateAccountlink()
    {
      await this.openNewAccountLink.click()
    }

    async selectAccountType()
    {
      await  this.accountTypedropdown.selectOption({label: 'SAVINGS'})
    }


    async clickopenAccountButton()
    {
        await this.openAccountButton.click()
    }

}