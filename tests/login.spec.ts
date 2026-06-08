
import { test, expect, Page } from '@playwright/test'

async function login(
  page: Page,
  username: string,
  password: string
) {

   await page
    .getByRole('textbox', { name: 'Username' })
    .fill(username)

  await page
    .getByRole('textbox', { name: 'Password' })
    .fill(password)

  await page
    .getByRole('button', { name: 'Login' })
    .click()
  
}


test.beforeEach(async ({ page }) => {

  await page.goto('https://www.saucedemo.com/')

})



test('user can login with valid credentials', async ({ page }) => {

  await login(page,
    'standard_user',
    'secret_sauce',
  )

  await expect(
    page.getByText('Products')
  ).toBeVisible()

  await expect(
  page.locator('body')
).toContainText('Sauce Labs Backpack')

})

test('user cant login with invalid password', async ({ page }) => {

 
  await login(page,
    'standard_user',
    '12345678',
  )

  await expect(
    page.getByText('Username and password do not match')
  ).toBeVisible()

})

test('user cant login with invalid username', async ({ page }) => {

  await login(page,
    'ramirocalvo',
    'secret_sauce',
  )

  await expect(
    page.getByText('Username and password do not match')
  ).toBeVisible()

})

test('user cannot login with empty credentials', async ({ page }) => {

 
await page
    .getByRole('button', { name: 'Login' })
    .click()

await expect(
    page.getByText('Username is required')
  ).toBeVisible()    
  

})

test('user cannot login with empty password', async ({ page }) => {

 
  await login(page,
    'standard_user',
    '',
  )

await expect(
    page.getByText('Password is required')
  ).toBeVisible()    
  

})

test('user cannot login with empty username', async ({ page }) => {

  await login(page,
    '',
    'secret_sauce',
  )

await expect(
    page.getByText('Username is required')
  ).toBeVisible()    
  

})


test('user cannot login with locked user', async ({ page }) => {

  await login(page,
    'locked_out_user',
    'secret_sauce',
  )

  await expect(
    page.getByText('Sorry, this user has been locked out.')
  ).toBeVisible()   
  

})



test('The url is correct post login', async ({ page }) => {

  await login(page,
    'standard_user',
    'secret_sauce',
  )

  await expect(page).toHaveURL(/inventory.html/)
  

})


test('login fields contain entered values', async ({ page }) => {

  await page
    .getByRole('textbox', { name: 'Username' })
    .fill('standard_user')

  await page
    .getByRole('textbox', { name: 'Password' })
    .fill('secret_sauce')

  await expect(
    page.getByRole('textbox', { name: 'Username' })
  ).toHaveValue('standard_user')

  await expect(
    page.getByRole('textbox', { name: 'Password' })
  ).toHaveValue('secret_sauce')

})

test('inventory contains six products', async ({ page }) => {

  await login(page,
    'standard_user',
    'secret_sauce'
  )

  await expect(page).toHaveURL(/inventory.html/)
  
  await expect(
  page.locator('.inventory_item')
).toHaveCount(6)

})