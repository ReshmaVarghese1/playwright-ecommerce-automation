import { expect, Page } from '@playwright/test';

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
  async productsClick() {
    await this.page.click('a[href="/products"]');
     await expect(this.page).toHaveURL(/\/products$/);
  }
  
    async searchProduct(name: string) {
    await this.page
        .getByPlaceholder('Search Product')
        .fill(name);
}

  async clickSearch() {
    await this.page.locator('#submit_search').click();
   }

   async clickProduct(name: string) {
     await this.page.click(`text=${name}`);
   }  
  }
  
   
 

