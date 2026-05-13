import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('has title', async ({ page }) => {
  
  const newCustomerName=faker.person.firstName();

  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
  await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
  await page.getByText('Sales Target org').click();
  await page.getByRole('button',{name:'New Sales Invoice '}).click();
  await page.locator('input[role="combobox"]').fill('Asika');
  await page.getByText('Asika store').click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#select_item1').fill('Orika');
  await page.getByText("Orika's 70's Sabut Garam Masala-4").click();
  await page.locator('#quantity1').fill('56');
  await page.locator('(//span[@class="ant-select-selection-item"])[6]').click();
  await page.waitForTimeout(3000);
  await page.getByText('pcs').nth(1).click();
  //await page.locator("//div[@class='ant-select-item-option-content' and text()='pcs']").click();
  await page.locator('#discount_type_amount1').click();
  await page.locator('#discount1').fill('250.56');
  await page.getByText('Total', { exact: true }).scrollIntoViewIfNeeded();
  //await page.getByRole('button',{name:'Cancel'}).click();
  await page.getByRole('button',{name:'Save As Draft'}).click();
  await page.locator('(//div[@class="_table_customername_style_14rpb_231 spacer cursor-pointer"])[1]').click();
  await expect(page.getByRole('button',{name:'Convert To Invoice'})).toBeVisible();
  await page.getByRole('button',{name:'Convert To Invoice'}).click();
  await page.getByRole('button',{name:'Close'}).click();
  await page.locator('(//div[@class="_table_customername_style_14rpb_231 spacer cursor-pointer"])[1]').click();
  //await page.locator('//button[.//svg[contains(@class,"ant-dropdown-trigger")]').click();
  await page.locator('.ant-dropdown-trigger').click();
  await page.locator("//div[text()='Delete']").click();
  await page.getByRole('button',{name:'Yes'}).click();
  await page.locator('#btn_new_sales_invoice').click();
  await page.locator('input[role="combobox"]').fill('Valasara');
  await page.getByText('Valasaravakkam Distributor').click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#select_item1').fill('Test-11');
  await page.getByText('Test-11').click();
  await page.locator('#select_item3').scrollIntoViewIfNeeded();
  await page.locator('#select_item3').fill('Orika');
  await page.getByText("Orika's 70's Sabut Garam Masala-4").click();
  await page.locator('#quantity1').fill('100.56');
  await page.locator('#quantity3').fill('75.78');
  await page.getByRole('button',{name:'Cancel'}).click();
  //await page.getByRole('button',{name:'Save and Send'}).click();
  //await page.locator('#sales_invoice_list_cus_link_48').click();
  await page.locator('(//div[@class="_table_customername_style_14rpb_231 spacer cursor-pointer"])[2]').click();
  await page.getByText('Sales Invoice').click();
  await page.getByText('5 days due').click();

  


















































































































})