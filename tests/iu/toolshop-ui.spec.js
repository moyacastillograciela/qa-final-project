

import { test, expect } from '@playwright/test';

import { ToolshopHomePage } from '../../pages/ToolshopHomePage.js';
import { ToolshopLoginPage } from '../../pages/ToolshopLoginPage.js';

const USER_EMAIL = 'customer@practicesoftwaretesting.com';
const USER_PASSWORD = 'welcome01';

test.describe('Toolshop - Pruebas UI utilizando POM', () => {

    // TS-UI-01: Abrir página principal
    test('TS-UI-01 - Abrir página principal', async ({ page }) => {

        const home = new ToolshopHomePage(page);

        await home.open();

        await expect(
            home.productNames.first()
        ).toBeVisible();

    });


    // TS-UI-02: Buscar producto
    test('TS-UI-02 - Buscar producto', async ({ page }) => {

        const home = new ToolshopHomePage(page);

        await home.open();

        await home.searchProduct('Hammer');

        await expect(
            home.productNames.first()
        ).toContainText(/hammer/i);

    });


    // TS-UI-03: Filtrar por categoría
    
test('TS-UI-03 - Filtrar por categoría', async ({ page }) => {

    const home = new ToolshopHomePage(page);

    await home.open();

    // Seleccionar categoría Hammer
    await home.filterByCategory('Hammer');

    // Validar que el filtro esté seleccionado
    const selectedCategory = page
        .locator('#filters')
        .getByText('Hammer', { exact: true });

    await expect(selectedCategory).toBeVisible();

    // Validar que el catálogo muestre productos
    await expect(
        home.productNames.first()
    ).toBeVisible({ timeout: 15000 });

    // Obtener productos resultantes
    const productNames = await home.getProductNames();

    // Validar que existan resultados
    expect(productNames.length).toBeGreaterThan(0);

    console.log('Productos encontrados:', productNames);

});



    // TS-UI-04: Iniciar sesión correctamente
    test('TS-UI-04 - Iniciar sesión correctamente', async ({ page }) => {

        const login = new ToolshopLoginPage(page);

        await login.open();

        await login.login(USER_EMAIL, USER_PASSWORD);

        await expect(page).toHaveURL(/account|dashboard/);

    });


    // TS-UI-05: Login con credenciales incorrectas
    test('TS-UI-05 - Login con credenciales incorrectas', async ({ page }) => {

        const login = new ToolshopLoginPage(page);

        await login.open();

        await login.login(
            'incorrecto@test.com',
            'PasswordIncorrecta123'
        );

        await expect(
            login.errorMessage
        ).toBeVisible();

    });

});
