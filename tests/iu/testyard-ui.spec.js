

import { test, expect } from '@playwright/test';

import { TestYardHomePage } from '../../pages/TestYardHomePage.js';
import { TestYardInputsPage } from '../../pages/TestYardInputsPage.js';
import { TestYardDropdownsPage } from '../../pages/TestYardDropdownsPage.js';
import { TestYardDynamicLoadingPage } from '../../pages/TestYardDynamicLoadingPage.js';


test.describe('TestYard - Pruebas UI utilizando POM', () => {

    // TY-UI-01: Abrir página principal
    test('TY-UI-01 - Abrir página principal', async ({ page }) => {

        const home = new TestYardHomePage(page);

        await home.open();

        await expect(home.heading).toBeVisible();

    });


    // TY-UI-02: Completar formulario
    test('TY-UI-02 - Completar formulario', async ({ page }) => {

        const inputs = new TestYardInputsPage(page);

        await inputs.open();

        await inputs.fillForm(
            'Graci QA',
            'graci.qa@test.com'
        );

        await inputs.submitForm();

        // Validar los datos ingresados
        await expect(inputs.nameInput).toHaveValue('Graci QA');

        await expect(inputs.emailInput).toHaveValue(
            'graci.qa@test.com'
        );

    });


    // TY-UI-03: Validar formulario vacío
    test('TY-UI-03 - Validar formulario vacío', async ({ page }) => {

        const inputs = new TestYardInputsPage(page);

        await inputs.open();

        // Enviar formulario vacío
        await inputs.submitForm();

        // Validar mensajes de error
        await expect(
            inputs.errorMessages.first()
        ).toBeVisible();

    });


    // TY-UI-04: Interactuar con dropdown
    test('TY-UI-04 - Interactuar con dropdown', async ({ page }) => {

        const dropdowns = new TestYardDropdownsPage(page);

        await dropdowns.open();

        // Seleccionar segunda opción
        await dropdowns.selectOptionByIndex(1);

        // Validar que exista una opción seleccionada
        const selectedValue = await dropdowns.getSelectedValue();

        expect(selectedValue).not.toBe('');

    });


    // TY-UI-05: Validar contenido dinámico
    test('TY-UI-05 - Validar contenido dinámico', async ({ page }) => {

        const dynamic = new TestYardDynamicLoadingPage(page);

        await dynamic.open();

        // Validar que inicialmente esté oculto
        await expect(dynamic.dynamicContent).toBeHidden();

        // Iniciar carga dinámica
        await dynamic.startLoading();

        // Validar que aparezca el contenido
        await expect(dynamic.dynamicContent).toBeVisible({
            timeout: 15000
        });

        await expect(dynamic.dynamicContent).toHaveText('Hello World!');

    });

});
