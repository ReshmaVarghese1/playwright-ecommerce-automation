import { expect, Page } from '@playwright/test';

export class productsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    

  }

  async clickViewProduct() {
     await this.page
        .locator('a[href="/product_details/1"]')
        .click();
  
  } 

 
  async verifyProduct() {
    return this.page.isVisible('h2:has-text("Blue Top")');

  }

  async verifyProductDetails() {
   await expect(
    this.page.locator('.product-information p')
        .filter({ hasText: 'Availability:' })
).toContainText('In Stock');

await expect(this.page.locator('#quantity')).toHaveValue('1');



  }




}
