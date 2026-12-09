
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SignupPage } from '../pages/signuppage';

type PageFixtures = {
    homePage: HomePage;
    signupPage: SignupPage;
};

export const test = base.extend<PageFixtures>({

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

    signupPage: async ({ page }, use) => {

        const signupPage = new SignupPage(page);

        await use(signupPage);
    }
});

export { expect } from '@playwright/test';
