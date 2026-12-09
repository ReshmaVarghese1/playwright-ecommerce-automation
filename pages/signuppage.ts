import { Page } from '@playwright/test';

export class SignupPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;

  }

   async getErrorMessage(SignupEmail: string, SignupPassword: string) {
     

     await this.page
        .locator('[data-qa="login-email"]')
        .fill(SignupEmail);

    await this.page
        .locator('[data-qa="login-password"]')
        .fill(SignupPassword);

    await this.page
        .getByRole('button', { name: 'Login' })
        .click();
    return await this.page.getByText('Your email or password is incorrect!').textContent();
  } 
  
}