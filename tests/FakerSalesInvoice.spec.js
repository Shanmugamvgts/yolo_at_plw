import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


let itemRate = faker.number.int({min:10,max:1000}).toString();
let itemQuentity = faker.number.float({min:1,max:100,precision:0.89}).toString();
let newCustomerName = faker.person.fullName();
let itemOne = faker.commerce.productName();
let lineDiscount = faker.number.float({min:1,max:1000,fractionDigits:2}).toString();
let discountPrice = faker.number.float({min: 100,max: 5000,fractionDigits: 2}).toString();
let shippingCost = faker.number.float({min: 50,max: 3000,fractionDigits: 2}).toString();
let chequeNumber = faker.number.int({ min: 100000, max: 999999 }).toString();
let futureDate = faker.date.future().toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
});
let receiveAmount = faker.number.int({min: 100,max: 5000}).toString();

test('has title', async ({ page }) => {








await page.goto('https://invoice.test.vgts.xyz/');
await page.getByRole('button',{name:'Log In'}).click();
await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
await page.getByRole('button',{name:'Log in'}).click();
await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
await page.getByText('DB Testing').click();
await page.getByText('New Sales Invoice ').click();
await page.getByRole('combobox').fill('Dinesh Kumar store');
await page.getByText('Dinesh Kumar store').click();
await page.getByRole('button',{name:'Next'}).click();
await page.locator('#select_item1').fill('Black Cardam');
await page.getByText('Black Cardamom-7').click();
await page.locator('#rate1').fill(itemRate);
await page.locator('#quantity1').fill(itemQuentity);
await page.locator('(//span[@class="ant-select-selection-item"])[5]').click();
await page.getByText('box').click();
await page.locator('#discount_type_amount1').click();
await page.locator('#discount1').fill(lineDiscount);
await page.locator('(//span[@class="ant-select-selection-item"])[6]').click();
await page.getByText('GST28').click();
await page.locator('(//span[@class="ant-select-selection-item"])[7]').click();
await page.getByText('CESS2').click();
await page.locator('(//span[@class="ant-select-selection-item"])[8]').click();
await page.locator('//div[text()="Amount"]').click();
await page.locator('#discount_price').fill(discountPrice);
await page.locator('#shipping_cost').fill(shippingCost);
await page.locator('(//span[@class="ant-select-selection-item"])[9]').click();
await page.locator("//div[text()='TCS']").click();
await page.locator('(//span[@class="ant-select-selection-item"])[10]').click();
await page.locator("//div[text()='TCS']").click();
//await page.locator('//span[text()="Select a"]').click();
//await page.getByRole('button',{name:'Save As Draft'}).click();
await page.getByRole('button',{name:'Cancel'}).click();
await page.locator('div.spacer.cursor-pointer').nth(1).click();
//await page.getByRole('button',{name:'Convert To Invoice'}).click();
await page.getByRole('button',{name:'Receive Payment'}).click();
await page.locator('#date').click();
await page.locator('#date').fill('10 May 2026');
await page.locator('#date').press('Enter');
await page.locator('#account').click();
await page.locator('#account').fill('Petty Cash');
await page.getByText('Petty Cash').click();
await page.locator('#receiveAmount ').fill(receiveAmount);
await page.locator('(//span[@class="ant-select-selection-item"])[3]').click();
await page.locator("//div[text()='Cheque']").click();
await page.getByPlaceholder('Enter the Cheque Number').scrollIntoViewIfNeeded();
await page.getByPlaceholder('Enter the Cheque Number').fill(chequeNumber);
await page.locator('#cheque_date').click();
await page.locator('#cheque_date').fill('11 May 2026');
await page.locator('#cheque_date').press('Enter');
await page.getByRole('button',{name:'Save Receipt'}).click();



});






test('inventorystock title', async ({ page }) => {
await page.goto('https://invoice.test.vgts.xyz/');
await page.getByRole('button',{name:'Log In'}).click();
await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
await page.getByRole('button',{name:'Log in'}).click();
await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
await page.getByText('DB Testing').click();
await page.locator('#tab_inventory').click();
await page.getByText('Turmeric-2').click();
let value1 = await page.locator('(//td[@class="ant-table-cell"])[72]').textContent();
//await expect(page.locator('(//td[@class="ant-table-cell"])[72]')).toBeVisible('2432.260 pcs');
await page.goto('https://fieldforce.test.vgts.xyz/fb3b02a6a8424d27ace50a8edb369111/beat?is_distributor=false&employeeId=2');
await page.waitForTimeout(5000);
await page.locator('.anticon > svg').first().click();
await page.waitForTimeout(5000);
await page.getByRole('link', { name: 'Reports' }).click();
await page.waitForTimeout(5000);
await page.getByText('Stock Statement').click();
await page.waitForTimeout(5000);
await page.getByText('2432.26').nth(2).scrollIntoViewIfNeeded();
let value2 = await page.getByText('2432.26').nth(2).textContent();
//await expect(page.getByText('2432.26').nth(2)).toBeVisible();
let num1 = parseFloat(value1);
console.log(num1);
let num2 = parseFloat(value2);
console.log(num2);
expect(num1).toBe(num2);
console.log('Values are equal');



});

test('inventory item stock title', async ({ page }) => {
await page.goto('https://invoice.test.vgts.xyz/');
await page.getByRole('button',{name:'Log In'}).click();
await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
await page.getByRole('button',{name:'Log in'}).click();
await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
await page.getByText('DB Testing').click();
await page.getByText('Inventory').click();
await page.waitForTimeout(3000);
await page.getByText('Turmeric-2').first().click();
await page.waitForTimeout(3000);
const beforeStockText = await page.locator('(//td[@class="ant-table-cell"])[72]').textContent();
console.log('Before Stock Text:', beforeStockText);
const beforeStock = parseFloat(beforeStockText.replace(/[^0-9.-]/g, ''));
console.log('Before Stock:', beforeStock);
//await page.locator('#tab_inventory').click();
//await page.getByText('Turmeric-2').click();
//let beforeStock = await page.locator('(//td[@class="ant-table-cell"])[72]').textContent();
await page.getByRole('button', { name: 'Close' }).click();
await page.getByRole('link', { name: 'Sales' }).click();
await page.waitForTimeout(5000);
await page.getByRole('button',  {name: 'New Sales Invoice' }).click();
await page.waitForTimeout(5000);
await page.getByRole('combobox').fill('Big bazzer store');
await page.getByText('Big bazzer store').click();
await page.waitForTimeout(5000);
await page.getByRole('button', { name: 'Next' }).click();
await page.waitForTimeout(5000);
await page.getByRole('textbox', { name: 'Bill Date' }).click();
await page.waitForTimeout(5000);
await page.getByRole('textbox', { name: 'Bill Date' }).fill('10 May 2026');
await page.getByRole('textbox', { name: 'Bill Date' }).press('Enter');
await page.waitForTimeout(5000);
await page.locator('#select_item1').fill('Turmeric');
await page.getByText('Turmeric-2').click();
await page.locator('#quantity1').fill('200');
await page.locator('#select_item3').scrollIntoViewIfNeeded();
await page.locator('#select_item3').fill('Turmeric');
await page.getByText('Turmeric-2').nth(1).click();
await page.locator('#quantity3').fill('2');
await page.locator('(//span[@class="ant-select-selection-item"])[8]').click();
await page.getByText('box').click();
await page.locator('#select_item5').scrollIntoViewIfNeeded();
await page.locator('#select_item5').fill('Turmeric');
await page.getByText('Turmeric-2').nth(2).click();
await page.locator('#quantity5').fill('1');
await page.locator('(//span[@class="ant-select-selection-item"])[11]').click();
await page.getByText('bundle').nth(1).click();
// capture quantities and units BEFORE navigating away
const unitsMap = { pcs: 1, box: 67, bundle: 610 };
const qty1 = parseFloat(await page.locator('#quantity1').inputValue()) || 0;
const qty2 = parseFloat(await page.locator('#quantity3').inputValue()) || 0;
const qty3 = parseFloat(await page.locator('#quantity5').inputValue()) || 0;
const unit2Text = (await page.locator('(//span[@class="ant-select-selection-item"])[8]').textContent())?.trim().toLowerCase() || 'box';
const unit3Text = (await page.locator('(//span[@class="ant-select-selection-item"])[11]').textContent())?.trim().toLowerCase() || 'bundle';
console.log(`quantities: qty1=${qty1}, qty2=${qty2}, qty3=${qty3}, unit2=${unit2Text}, unit3=${unit3Text}`);
const invoiceSoldQty = qty1 + qty2 * (unitsMap[unit2Text] ?? 1) + qty3 * (unitsMap[unit3Text] ?? 1);
console.log('invoice soldQty:', invoiceSoldQty);
//await page.getByRole('button', { name: 'Cancel' }).click();
await page.getByRole('button', { name: 'Save and Send' }).click();
await page.getByText('Inventory').click();
await page.waitForTimeout(3000);
//await page.getByPlaceholder('Search').fill('Turmeric');
await page.getByText('Turmeric-2').click();
await page.waitForTimeout(3000);
//await page.locator('.ant-drawer-mask').click();
const afterStockText = await page.locator('(//td[@class="ant-table-cell"])[72]').textContent();
console.log('After Stock:', afterStockText);
const afterStock = parseFloat(afterStockText.replace(/[^0-9.-]/g, ''));
const actualSoldQty = beforeStock - afterStock;
console.log('beforeStock:', beforeStock);
console.log('afterStock:', afterStock);
console.log('actualSoldQty (observed):', actualSoldQty);
console.log('invoiceSoldQty (calculated):', invoiceSoldQty);
expect(afterStock).toBeCloseTo(beforeStock - invoiceSoldQty, 2);


//let value1 = await page.locator('(//td[@class="ant-table-cell"])[72]').textContent();
//await expect(page.locator('(//td[@class="ant-table-cell"])[72]')).toBeVisible('2432.260 pcs');
await page.goto('https://fieldforce.test.vgts.xyz/fb3b02a6a8424d27ace50a8edb369111/beat?is_distributor=false&employeeId=2');
await page.waitForTimeout(5000);
await page.locator('.anticon > svg').first().click();
await page.waitForTimeout(5000);
await page.getByRole('link', { name: 'Reports' }).click();
await page.waitForTimeout(5000);
await page.getByText('Stock Statement').click();
await page.waitForTimeout(5000);


const reportRow = page.locator('//div[contains(@class,"ant-table-row")][.//div[text()="Turmeric-2"]]');
await reportRow.scrollIntoViewIfNeeded();
const reportCells = reportRow.locator('.ant-table-cell.blue-column');
const reportCount = await reportCells.count();
let value2;
for (let i = 0; i < reportCount; i++) {
  const cellText = await reportCells.nth(i).textContent();
  const cellValue = parseFloat(cellText.replace(/[^0-9.-]/g, ''));
  console.log(`report cell ${i}:`, cellText, cellValue);
  if (Math.abs(cellValue - afterStock) < 0.5) {
    value2 = cellValue;
    break;
  }
}
if (value2 === undefined && reportCount > 0) {
  const fallbackText = await reportCells.nth(reportCount - 1).textContent();
  value2 = parseFloat(fallbackText.replace(/[^0-9.-]/g, ''));
  console.log('fallback report value:', fallbackText, value2);
}
let num1 = afterStock;
console.log('afterStock:', num1);
let num2 = value2;
console.log('report stock:', num2);
expect(num1).toBeCloseTo(num2, 2);
console.log('Values are equal');









});


test('inventory All items', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button',{name:'Log In'}).click();
  await page.getByRole('textbox',{name:'Email'}).fill('santhosh@yoloworks.com');
  await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.locator('(//div[@class="_header_organisation_popover_1oxpw_39 menu_popover "])[2]').click();
  await page.getByText('DB Testing').click();
  await page.locator('#tab_inventory').click();
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('div.ant-table-row, tr.ant-table-row, table.ant-table tbody tr', { state: 'visible', timeout: 20000 });

  const inventoryRows = page.locator('div.ant-table-row, tr.ant-table-row, table.ant-table tbody tr');
  const inventoryCount = await inventoryRows.count();
  console.log('inventoryCount:', inventoryCount);
  expect(inventoryCount).toBeGreaterThan(0);

  const inventoryMap = {};


  // =========================================
  // INVENTORY TABLE WAIT
  // =========================================

  for (let i = 0; i < inventoryCount; i++) {

    const row = inventoryRows.nth(i);

    const cells = row.locator('td');

    const cellCount = await cells.count();

    if (cellCount < 2) continue;

    const allCells = [];

    for (let j = 0; j < cellCount; j++) {

      const text = (
        await cells.nth(j).textContent()
      )?.trim() || '';

      allCells.push(text);
    }

    console.log(`Inventory Row ${i}:`, allCells);

    // ===== ITEM NAME =====
    const itemName = allCells[1];

    // ===== QTY =====
    const qtyText = allCells[cellCount - 1];

    const inventoryQty = parseFloat(
      qtyText.replace(/[^0-9.]/g, '')
    );

    console.log(
      `Inventory => ${itemName} : ${inventoryQty}`
    );

    if (
      itemName &&
      !Number.isNaN(inventoryQty)
    ) {

      inventoryMap[itemName.trim()] = inventoryQty;
    }
  }

  console.log('Inventory Map:', inventoryMap);

  // =========================================
  // SALES DATA
  // =========================================

  const salesMap = {

    'Turmeric-2': 1224.26,
  };

  console.log('Sales Map:', salesMap);

  // =========================================
  // FIELD FORCE
  // =========================================

  await page.goto(
    'https://fieldforce.test.vgts.xyz/fb3b02a6a8424d27ace50a8edb369111/beat?is_distributor=false&employeeId=2'
  );

  await page.waitForTimeout(5000);

  await page.locator('.anticon > svg')
    .first()
    .click();

  await page.waitForTimeout(3000);

  await page.getByRole('link', {
    name: 'Reports'
  }).click();

  await page.waitForTimeout(3000);

  await page.getByText('Stock Statement').click();

  await page.waitForLoadState('networkidle');

  // =========================================
  // STOCK STATEMENT TABLE WAIT
  // =========================================

  const reportRows = page.locator('tr.ant-table-row');

  

  await reportRows.first().waitFor({
     state: 'visible',
     timeout: 30000
   });

   //=========================================
   //LOAD ALL ROWS
   //=========================================

   let previousCount = 0;

   for (let i = 0; i < 30; i++) {

     const currentCount = await reportRows.count();

     if (
      currentCount === previousCount &&
       i > 5
     ) {
       break;
     }

     previousCount = currentCount;

     if (currentCount > 0) {

       await reportRows
         .nth(currentCount - 1)
         .scrollIntoViewIfNeeded();
     }

     await page.waitForTimeout(500);
   }

   const reportCount = await reportRows.count();

   console.log('Stock Statement Count:', reportCount);

   expect(reportCount).toBeGreaterThan(0);

  // =========================================
  // STOCK STATEMENT ITEM NAME + QTY
  // =========================================

  const stockStatementMap = {};

  for (let i = 0; i < reportCount; i++) {

    const row = reportRows.nth(i);

    const cells = row.locator('td');

    const cellCount = await cells.count();

    if (cellCount < 2) continue;

    const allCells = [];

    for (let j = 0; j < cellCount; j++) {

      const text = (
        await cells.nth(j).textContent()
      )?.trim() || '';

      allCells.push(text);
    }

    console.log(`Stock Row ${i}:`, allCells);

    // ===== ITEM NAME =====
    const itemName = allCells[1];

    // ===== STOCK QTY =====
    const qtyText = allCells[cellCount - 1];

    const stockQty = parseFloat(
      qtyText.replace(/[^0-9.]/g, '')
    );

    console.log(
      `Stock Statement => ${itemName} : ${stockQty}`
    );

    if (
      itemName &&
      !Number.isNaN(stockQty)
    ) {

      stockStatementMap[itemName.trim()] = stockQty;
    }
  }

  console.log(
    'Stock Statement Map:',
    stockStatementMap
  );

  // =========================================
  // COUNT VALIDATION
  // =========================================

  console.log(
    `Inventory Count = ${inventoryCount}`
  );

  console.log(
    `Stock Statement Count = ${reportCount}`
  );

  // =========================================
  // FINAL VALIDATION
  // =========================================

  console.log('\n========== FINAL REPORT ==========\n');

  for (const itemName in inventoryMap) {

    const inventoryQty =
      inventoryMap[itemName];

    const salesQty =
      salesMap[itemName] || 0;

    const expectedBalance =
      inventoryQty - salesQty;

    const stockQty =
      stockStatementMap[itemName];

    console.log(
      `Item Name : ${itemName}`
    );

    console.log(
      `Inventory Qty : ${inventoryQty}`
    );

    console.log(
      `Sales Qty : ${salesQty}`
    );

    console.log(
      `Expected Balance : ${expectedBalance}`
    );

    console.log(
      `Stock Statement Qty : ${stockQty}`
    );

    console.log('--------------------------------');

    expect(stockStatementMap)
      .toHaveProperty(itemName);

    expect(stockQty)
      .toBeCloseTo(expectedBalance, 2);
  }

});