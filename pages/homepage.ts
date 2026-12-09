import { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://automationexercise.com');
  }

  async clickLoginButton() {
    await this.page.getByRole('link', { name: 'Signup / Login' }).click();
   
  }

 

}