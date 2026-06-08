// ======================================================
// IMPORTS
// ======================================================

// "import" sirve para traer herramientas desde Playwright.

// "test"
// -> se usa para crear casos de prueba automatizados.

// "expect"
// -> se usa para hacer validaciones (assertions).

import { test, expect } from '@playwright/test';



// ======================================================
// TEST 1
// ======================================================

// test()
// -> define un caso de prueba.

// El primer parámetro:
// 'has title'
// -> es el nombre del test.
// -> aparecerá en reportes y resultados.

// async
// -> indica que la función es asíncrona.
// -> Playwright necesita esperar acciones como:
//    - abrir páginas
//    - hacer clicks
//    - esperar respuestas
//    - cargar elementos

// ({ page })
// -> "page" representa la pestaña/navegador actual.
// -> con "page" controlamos toda la web.

test('la pagina principal debe contener el titulo Playwright', async ({ page }) => {

  // ======================================================
  // NAVEGAR A UNA WEB
  // ======================================================

  // await
  // -> significa:
  //    "esperá que esta acción termine antes de continuar"

  // page.goto()
  // -> abre una URL en el navegador.

  await page.goto('https://playwright.dev/');



  // ======================================================
  // ASSERTION / VALIDACIÓN
  // ======================================================

  // expect()
  // -> sirve para validar comportamientos esperados.

  // expect(page)
  // -> estamos validando algo relacionado a la página actual.

  // toHaveTitle()
  // -> valida el título de la página.

  // /Playwright/
  // -> expresión regular.
  // -> por ahora pensalo como:
  //    "el título debe contener la palabra Playwright"

  await expect(page).toHaveTitle(/Playwright/);

});



// ======================================================
// TEST 2
// ======================================================

// Este test:
// 1. Abre la web
// 2. Busca un link
// 3. Hace click
// 4. Valida que aparezca un texto

test('get started link', async ({ page }) => {

  // ======================================================
  // ABRIR LA WEB
  // ======================================================

  await page.goto('https://playwright.dev/');



  // ======================================================
  // LOCATORS
  // ======================================================

  // getByRole()
  // -> sirve para buscar elementos HTML usando accesibilidad.

  // Es una de las mejores formas de localizar elementos
  // en Playwright.

  // 'link'
  // -> indica que buscamos un link HTML.

  // { name: 'Get started' }
  // -> buscamos el link cuyo texto visible sea:
  //    "Get started"

  // .click()
  // -> hace click sobre el elemento encontrado.

  await page.getByRole('link', { name: 'Docs' }).click();



  // ======================================================
  // VALIDAR ELEMENTO VISIBLE
  // ======================================================

  // getByRole('heading')
  // -> busca un heading HTML:
  
  //    h1, h2, h3, etc.

  // { name: 'Installation' }
  // -> busca el heading cuyo texto visible sea:
  //    "Installation"

  // expect(...)
  // -> valida el elemento encontrado.

  // toBeVisible()
  // -> valida que el elemento esté visible en pantalla.

  await expect(
    page.getByRole('heading', { name: 'Installation' })
  ).toBeVisible();

});



// ======================================================
// RESUMEN GENERAL
// ======================================================

// Este archivo hace lo siguiente:
//
// TEST 1
// - abre playwright.dev
// - valida el título
//
// TEST 2
// - abre playwright.dev
// - hace click en "Get started"
// - valida que aparezca "Installation"
//
// ======================================================



// ======================================================
// CONCEPTOS IMPORTANTES APRENDIDOS
// ======================================================

// import
// -> importar herramientas

// test()
// -> crear casos de prueba

// expect()
// -> validaciones/assertions

// async
// -> función asíncrona

// await
// -> esperar una acción

// page
// -> navegador/pestaña actual

// goto()
// -> abrir URL

// getByRole()
// -> buscar elementos

// click()
// -> hacer click

// toHaveTitle()
// -> validar título

// toBeVisible()
// -> validar visibilidad

// ======================================================