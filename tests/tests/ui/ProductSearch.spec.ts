import { test, expect } from '../../../fixture/pageFixture';
import * as path from 'path';
import { DataReader } from '../../../utilities/DataReader';

test('search product', async ({ homePage, productPage }) => {
    await homePage.goto();
    await homePage.productsClick();
    await homePage.searchProduct('Blue Top');
    await homePage.clickSearch();   

    await productPage.clickViewProduct();

    await productPage.verifyProduct();
    await productPage.verifyProductDetails();

});