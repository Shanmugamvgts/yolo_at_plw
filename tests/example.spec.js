// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Welcome Back/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');

  // Click the get started link.
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByLabel('Email id').fill('santhosh@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page .getByRole('button',{name: 'Log in' }).click();
  
  // Expects page to have a heading with the name of Installation.
  await expect(page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]')).toBeVisible();
  await page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]').click();
  
    
 await page.locator('//div[text()="Sales Target org"]').click();
 await page.locator('//img[@alt="profile"]').click();
 await page.locator('//div[contains(text(),"Log out")]').click();

});
test('get started link one', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByLabel('Email id').fill('');
  await page.locator('//input[@id="password"]').fill('');
  await page .getByRole('button',{name: 'Log in' }).click();
  await expect(page.getByText('Username is Required')).toBeVisible();
  await expect(page.getByText('Password is Required')).toBeVisible();
//email empty
  await page.getByLabel('Email id').fill('');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page .getByRole('button',{name: 'Log in' }).click();
  await expect(page.getByText('Username is Required')).toBeVisible();
//password empty
  await page.getByLabel('Email id').fill('santhosh@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('');
  await page .getByRole('button',{name: 'Log in' }).click();
  await expect(page.getByText('Password is Required')).toBeVisible();
//wrong credentials
  await page.getByLabel('Email id').fill('santhoshyfdhgdhaghdd@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('Admin@125853$');
  await page.getByRole('button',{name: 'Log in' }).click();
  //await expect(page.getByText('Your email is not associated with our service!')).toBeVisible();
  await expect(page.locator("//div[contains(text(),'Your email is not associated')]")).toBeVisible();
//Password less than minimum length
  await page.getByLabel('Email id').fill('santhosh@vishgyana.com');
  await page.locator('//input[@id="password"]').fill('admi@123');
  await page.getByRole('button',{name: 'Log in' }).click();
  await expect(page.locator('//div[contains(text(),"Unable to log in with provided credentials.")]')).toBeVisible();
//Invalid Email
  await page.getByLabel('Email id').fill('abc631563516877676dgasga');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page.getByRole('button',{name: 'Log in'}).click();
  await expect(page.locator('//div[@id="username_help"]')).toHaveText('Invalid Email!');
  await expect(page.locator('//div[@id="username_help"]')).toBeVisible();

//White space
  await page.getByLabel('Email id').fill('                        santhosh@yoloworks.com     ');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('alert')).toContainText('Invalid Email');
//Case Sensitivity check(email)
  await page.getByLabel('Email id').fill('SANTHOSH@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('alert')).toContainText('Invalid Email');
  await page.locator('//img[@alt="profile"]').click();
  await page.locator('//div[contains(text(),"Log out")]').click();
  await page .getByRole('button',{name: 'Log in' }).click();
//Case sensitivity Password
  await page.getByLabel('Email id').fill('santhosh@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('admin@123$');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Unable to log in with provided credentials.')).toBeVisible();
//Check box
  await page.getByLabel('Email id').fill('santhosh@yoloworks.com');
  await page.locator('//input[@id="password"]').fill('Admin@123$');
  await page.getByRole('checkbox', { name: 'Show Password' }).check();
  await page.getByRole('checkbox', { name: 'Show Password' }).uncheck();
  
  



  






  



})
