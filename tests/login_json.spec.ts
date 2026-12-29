import { expect, test } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import testdata from '../test-data/testdata.json'
//import testdata = require('../test-data/testdata.json');

test('valid login test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginPage();
    // await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.login(
        testdata.valid_user.username,
        testdata.valid_user.password
    );

    // await loginPage.verifyLoginSuccess();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('invalid login test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginPage();
    // await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.login(
        testdata.valid_user.username,
        testdata.valid_user.password
    );

  //  await expect(loginPage.errorMessage).toBeVisible();
});
