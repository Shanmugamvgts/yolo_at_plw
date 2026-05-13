import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://invoice.test.vgts.xyz/');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.getByRole('textbox',{name:'Email id'}).fill('santhosh@yoloworks.com');
  await page.getByRole('textbox',{name:'Password'}).fill('Admin@123$');
  await page.getByRole('button',{name:'Log in'}).click();
  await page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]').click();
  await page.locator('//div[@class="_popover_content_add_organisation_button_1oxpw_70"]').click();
  await page.waitForTimeout(4000);
  await page.getByRole('textbox',{name:'Organisation Name'}).fill('');
  await page.locator('#business_type').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
  await page.locator('#business_category').click();
  await page.waitForTimeout(3500);
  await expect(page.getByText('Chemicals')).toBeVisible();
  await page.getByText('Chemicals').click();
  //await page.locator('(//div[@class="ant-select-item-option-content"])[8]').click();
  await page.getByRole('button',{name:'Next'}).click();
  await expect(page.getByText('Name is Required')).toBeVisible();
  await page.getByRole('button',{name:'Cancel'}).click();
  //Click empty field
  await page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]').click();
  await page.locator('//div[@class="_popover_content_add_organisation_button_1oxpw_70"]').click();
  await page.getByRole('button',{name:'Next'}).click();
  await expect(page.getByText('Name is Required')).toBeVisible();
  await expect(page.getByText('Business Type is Required')).toBeVisible();
  await expect(page.getByText('Business Category is Required')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();

  //Text length
  
  await page.getByRole('textbox',{name:'Organisation Name'}).fill('DDDDDDdddDDDDdddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddDDDDDDDDDDDDDDDDXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
  await page.locator('#business_type').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
  await page.locator('#business_category').click();
  await expect(page.getByText('Chemicals')).toBeVisible();
  await page.getByText('Chemicals').click();
  //await page.locator('(//div[@class="ant-select-item-option-content"])[8]').click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.waitForTimeout(3000);
  await expect(page.getByText('Organisation Name is too long')).toBeVisible();
  await page.getByRole('button',{name:'Cancel'}).click();
//Positive flow
  await page.locator('//div[@class="_organisation_main_logo_container_1ly08_8"]').click();
  await page.locator('//div[@class="_popover_content_add_organisation_button_1oxpw_70"]').click();
  //await page.waitForTimeout(4000);
  await page.getByRole('textbox',{name:'Organisation Name'}).fill('new org pvt ltd');
  await page.locator('#business_type').click();
  await page.locator('(//div[@class="ant-select-item-option-content"])[1]').click();
  await page.locator('#business_category').click();
  await expect(page.getByText('Chemicals')).toBeVisible();
  await page.getByText('Chemicals').click();
  //await page.locator('(//div[@class="ant-select-item-option-content"])[8]').click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:'Create Organization'}).click();
  await expect(page.getByText('Please Select GST Status!')).toBeVisible();
  await page.locator('#registration_type').click();
  await page.locator("//div[text()='Registered']").click();
  await page.getByRole('textbox',{name:'GST Number'}).fill('');
  await page.getByRole('button',{name:'Create Organization'}).click();
  await expect(page.getByText('Gst Num is Required')).toBeVisible();
  await page.getByRole('button',{name:'Back'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.locator('#registration_type').click();
  await page.locator("//div[text()='Registered']").click();
  await page.getByRole('textbox',{name:'GST Number'}).fill('23AAACC1206D2Zn');
  await page.getByRole('button',{name:'Create Organization'}).click();
  await expect(page.getByText('Invalid GST Number')).toBeVisible();
  await page.getByRole('button',{name:'Back'}).click();
  //Address field empty
  await page.getByRole('button',{name:'Add Address'}).click();
  await page.getByRole('button',{name:'Save Address'}).click();
  await expect(page.getByText('City/Town is Required!')).toBeVisible();
  await expect(page.getByText('Please Select State!')).toBeVisible();
  await expect(page.getByText('Billing Pincode is Required')).toBeVisible();
  //Address text length
  await page.getByRole('textbox',{name:'Address Line 1 '}).fill('No.99 vinayagam street 2nd crosss nagar vv main road dgdgdgdgdg');
  await page.getByRole('button',{name:'Save Address'}).click();
  await expect(page.getByText('Address is too long (Only 50 characters are allowed)!')).toBeVisible();
//City text length
  await page.getByRole('textbox',{name:'Address Line 1 '}).fill('No.99 vinayagam street 2nd crosss nagar ');
  await page.getByRole('textbox',{name:'City/Town'}).fill('EEEEEEEEEEEEEEEEEE yhdgajgdjagjdgajfga jfhgajfgjagfjagfja fhjahjf');
  await page.locator('#billing_state').click();
  await page.locator('input[role="combobox"]').fill('Tamil');
  await page.getByText('Tamil Nadu').click();
  await page.locator('#billing_pincode').fill('600067');
  await page.getByRole('button',{name:'Save Address'}).click();
  await expect(page.getByText('City/Town is too long!')).toBeVisible();
//State 


  





})


























