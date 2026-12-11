
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SignupPage } from '../pages/signuppage';
import { productsPage } from '../pages/productsPage';

type PageFixtures = {
    homePage: HomePage;
    signupPage: SignupPage;
    productPage: productsPage;
};

export const test = base.extend<PageFixtures>({

     page: async ({ page }, use) => {

        await page.route(
            /googlesyndication|doubleclick|googleadservices/,
            async route => {
                await route.abort();
            }
        );

        await use(page);
    },

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

    signupPage: async ({ page }, use) => {

        const signupPage = new SignupPage(page);

        await use(signupPage);
    },
    productPage: async ({ page }, use) => {

        const productPage = new productsPage(page);

        await use(productPage);
    }

});

export { expect } from '@playwright/test';
