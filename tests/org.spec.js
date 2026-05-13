import { test, expect } from '@playwright/test';
const { faker } = require('@faker-js/faker');

test('has title', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Welcome Back/);
});

test('get started link', async ({ page }) => {
    const orgname = faker.company.name();
  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.getByRole('textbox',{name:'Email id'}).fill('santhosh@yoloworks.com');
  await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
  await page.getByRole('button',{name:'Log in'}).click();
  //await page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]').click();
  await page.locator('//div[@class="_organisation_main_1ly08_1"]').click();
  //await page.getByText('Add New Organization').scrollIntoViewIfNeeded();
  await page.getByText('Add New Organization').click();
  await page.waitForTimeout(3000);
  //await expect(page.getByRole('header',{name:/Setup Organisation/i})).toBeVisible();
  //await expect(page.getByText('Setup Organisation')).toBeVisible();
  await page.getByLabel('Organisation Name').fill(orgname);
  await page.locator('#business_type').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
  await page.locator('#business_category').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[8]').click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('textbox',{name:'Organisation Phone Number'}).fill('9807678976');
  await page.getByRole('textbox',{name:'Email id'}).fill('sdfadabdnabnandb@gmail.com');
  await page.getByRole('button',{name:'Add Address'}).click();
  await page.getByRole('textbox',{name:'Address Line 1'}).fill('No.890 RRRRRRRRRRRRRRRRRRR,UUUUUUUUUUU');
  await page.getByRole('textbox',{name:'Address Line 2'}).fill('ghjfjkfhjk kjfjwgjfgsjfgsj');
  await page.getByRole('textbox',{name:'City/Town'}).fill('Chennai');
  await page.locator('#billing_state').click();
  await page.locator('//div[@class="ant-select-item ant-select-item-option ant-select-item-option-active"]').click();
  await page.getByRole('textbox',{name:'Pincode'}).fill('600012');
  await page.getByRole('checkbox',{name:'Use Billing address as your Shipping Address'}).uncheck();
  await page.getByRole('checkbox',{name:'Use Billing address as your Shipping Address'}).check();
  await page.getByRole('button',{name:'Save Address'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#registration_type').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
  await page.getByRole('textbox',{name:'GST Number'}).fill('23AAACC1206D2ZN');
  await page.locator('(//button[@type="button"])[2]').click();
  await page.locator('(//button[@type="button"])[3]').click();
  await page.waitForTimeout(2000);
  //await page.locator('#name').clear();
  await page.locator('#name').fill(''); 
  await page.locator('#name').fill('Krishna Sweets');



















});