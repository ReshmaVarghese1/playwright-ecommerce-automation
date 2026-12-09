import { test, expect } from '../fixture/pageFixture';
import * as path from 'path';
import { DataReader } from '../utilities/DataReader';

test('Invalid Login', async ({ homePage, signupPage  }) => {

  const loginData = DataReader.readJson(
    path.resolve(__dirname, '../test-data/loginData.json')
);
  await homePage.goto();
  await homePage.clickLoginButton();
    const errorMessage = await signupPage.getErrorMessage(loginData.email, loginData.password);
    expect(errorMessage).toBe('Your email or password is incorrect!');

});
 