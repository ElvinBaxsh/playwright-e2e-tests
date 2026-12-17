import { test as base } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users, PASSWORD } from '../test-data/users';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loggedIn: InventoryPage;
  allureLabels: void;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  // Opens the store already logged in as the standard user.
  loggedIn: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.open();
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await use(inventoryPage);
  },
  allureLabels: [
    async ({}, use, testInfo) => {
      await allure.epic(testInfo.project.name === 'api' ? 'API' : 'Web UI');
      await allure.feature(testInfo.titlePath[1]);
      await allure.severity(testInfo.tags.includes('@smoke') ? 'critical' : 'normal');
      await use();
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
