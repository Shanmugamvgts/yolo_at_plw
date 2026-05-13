import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
  await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
  await page.getByText('Offline Warehouse').scrollIntoViewIfNeeded();
  await expect(page.getByText('Offline Warehouse')).toBeVisible();
  await page.getByText('Offline Warehouse').click();
  await page.locator('#btn_customer').click();
  await page.getByRole('button', { name: 'Customer' }).click();
  await page.getByText('Business Customer').click();
  await page.getByRole('textbox',{name:'Organisation Name  '}).fill('Saravana kumar ');
  await page.locator('#business_type').click();
  await page.locator('//div[@class="ant-select-item-option-content" and text()="Retailer"]').click();
  await page.locator('#business_category').click();
  await page.locator('//div[@class="ant-select-item-option-content" and text()="Chemicals"]').click();
  //await page.locator('#business_tags').click();
  //await page.getByRole('button', { name: 'Add Business Tag' }).click();
  //await page.locator('#name').nth(1).fill('business tag one');
  //await page.getByRole('textbox', { name: 'Description' }).fill('Testing points');
  //await page.getByRole('button',{name:'Save'}).click();
  //await page.locator('#business_tags').click();
  //await page.locator('//div[@class="ant-select-item-option-content" and text()="business tag"]').click();
  //await page.waitForTimeout(3000);
  await page.locator('#opening_balance').fill('2000.89');
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#phone').fill('9840786578');
  await page.locator('#email').fill('sharavanan89sakthi@getMaxListeners.com');
  //Address flow
  await page.getByRole('button',{name:'Add Address'}).click();
  await page.locator('#billing_address1').fill('No.89 murugappa street poeriyar nagar');
  await page.getByRole('textbox',{name:'Address Line 2 (Optional)  '}).fill('no.78 ganeshan street ');
  await page.locator('#billing_city').fill('chennai');
  await page.locator('#billing_state').click();
  await page.locator('input[role="combobox"]').fill('Tamil');
  await page.getByText('Tamil Nadu').click();
  await page.locator('#billing_pincode').fill('600049');
  await page.getByRole('button',{name:'Save Address'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#registration_type').click();
  await page.getByText('UnRegistered').click();
  await page.getByRole('button',{name:'Create Customer'}).click();
  











})