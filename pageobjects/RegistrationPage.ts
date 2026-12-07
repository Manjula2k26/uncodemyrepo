import { Page, Locator } from '@playwright/test'
export class RegistrationPage {
    private page: Page
    private FirstName: Locator
    private lastName: Locator
    private Address: Locator
    private City: Locator
    private State: Locator
    private ZipCode: Locator
    private PhoneNumber: Locator
    private Ssn: Locator
    private UserName: Locator
    private Password: Locator
    private confirmPassword: Locator
    private RegisterButton: Locator

    constructor(page: Page) {
        this.page = page
        this.FirstName = page.locator(`//tr[td[contains(., 'First Name:')]]//input[@type='text']`)
        this.lastName = page.locator(`//tr[td[contains(., 'Last Name:')]]//input[@type='text']`)
        this.Address = page.locator(`//tr[td[contains(., 'Address:')]]//input[@type='text']`)
        this.City = page.locator(`//tr[td[contains(., 'City:')]]//input[@type='text']`)
        this.State = page.locator(`//tr[td[contains(., 'State:')]]//input[@type='text']`)
        this.ZipCode = page.locator(`//tr[td[contains(., 'Zip Code:')]]//input[@type='text']`)
        this.PhoneNumber = page.locator("//input[@id='customer.phoneNumber']")
        this.Ssn = page.locator("//input[@id='customer.ssn']")
        this.UserName = page.locator("//input[@id='customer.username']")
        this.Password = page.locator("//input[@id='customer.password']")
        this.confirmPassword = page.locator("//input[@id='repeatedPassword']")
        this.RegisterButton = page.locator("//input[@value='Register']")
    }

    async registerUser(
        fname: string,
        lname: string,
        address: string,
        city: string,
        state: string,
        zipcode: string,
        phonenumber: string,
        ssn: string,
        username: string,
        password: string,
        confirmpassword:string

    ): Promise<void> {
        await this.FirstName.fill(fname)
        await this.lastName.fill(lname)
        await this.Address.fill(address)
        await this.City.fill(city)
        await this.State.fill(state)
        await this.ZipCode.fill(zipcode)
        await this.PhoneNumber.fill(phonenumber)
        await this.Ssn.fill(ssn)
        await this.UserName.fill(username)
        await this.Password.fill(password)
        await this.confirmPassword.fill(password)
    }

    async clickOnRegisterbutton(): Promise<void> {
        await this.RegisterButton.click()
    }

}