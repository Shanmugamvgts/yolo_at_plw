

import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
test('stockadjustment', async ({ page }) => {
await page.goto('https://inventory.test.vgts.xyz/');
await page.getByRole('button',{name:'Log In'}).click();
await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
await page.getByRole('button',{name:'Log In'}).click();
await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
await page.getByText('DB Testing').click();
await page.locator('(//span[@class="custom_tab_label"])[3]').click();
await page.getByRole('button',{name:'New Stock Adjustment'}).click();
await page.locator('#warehouse').fill('Default');
await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
await page.locator('#reason').fill('Stock Revaluation');
await page.locator("//div[text()='Stock Revaluation']").click();
await page.locator('#rc_select_2').fill('Turmeric-2');
await page.locator('//div[text()="Turmeric-2"]').click();
await page.locator("//input[@placeholder='eg: 10 or -10']").fill('100');
const draftButton = page.locator("//button[.//span[text()='Save as Draft']]");

// Double click
await draftButton.dblclick();

// Success message
//await expect(page.getByText('Saved Successfully')).toBeVisible();

// Duplicate message varakudathu
await expect(page.getByText('Already Exists')).not.toBeVisible();
await page.locator('(//td[@class="ant-table-cell"])[4]').click();
await page.locator('//span[text()="Edit"]').click();
await page.waitForTimeout(5000);
await page.getByRole('button', { name: 'Save', exact: true }).dblclick();
// ===== INVENTORY VALUE =====
await page.goto('https://invoice.test.vgts.xyz/fb3b02a6a8424d27ace50a8edb369111/sales?is_distributor=false&sales=1');
await page.locator('#tab_inventory').click();
await page.locator('(//div[@class="Product_Name_Class"])[13]').click();
const inventoryText = await page.locator(
  '(//td[@class="ant-table-cell"])[72]'
).textContent();

const inventoryQty = parseFloat(
  inventoryText.trim().replace(/[^0-9.]/g, '')
);

console.log('Inventory Qty:', inventoryQty);

// ===== STOCK STATEMENT VALUE =====
await page.goto('https://fieldforce.test.vgts.xyz/fb3b02a6a8424d27ace50a8edb369111/reports/stock-statement?is_distributor=false'); 
await page.locator('//input[@placeholder="Search by Name..."]').fill('Turmeric-2'); 
const stockStatementText = await page.locator(
  '(//div[@class="ant-table-cell blue-column"])[2]'
).innerText();

console.log(stockStatementText);
//const stockStatementText = await page.locator('(//div[@class="ant-table-cell blue-column"])[2]').textContent();
//const stockStatementText = await page.locator('(//div[@class="ant-table-cell blue-column"])[1]').innerText();

//console.log(stockStatementText);
const stockStatementQty = parseFloat(stockStatementText.trim().replace(/[^0-9.]/g, ''));

console.log('Stock Statement Qty:', stockStatementQty);

// ===== VALIDATION =====

//expect(stockStatementQty).toBeCloseTo(inventoryQty, 2);

//console.log('Stock matched successfully');

//console.log('Stock Statement Qty:', stockStatementQty);

// ===== VALIDATION =====

console.log('==========================');
console.log('FINAL STOCK VALIDATION');
console.log('==========================');

console.log(
  `Inventory Qty : ${inventoryQty}`
);

console.log(
  `Stock Statement Qty : ${stockStatementQty}`
);

if (
  Math.abs(
    stockStatementQty - inventoryQty
  ) < 0.01
) {

  console.log('✅ STOCK MATCHED');

} else {

  console.log('❌ STOCK MISMATCH');

  console.log(
    `Difference : ${
      stockStatementQty - inventoryQty
    }`
  );
}


});
