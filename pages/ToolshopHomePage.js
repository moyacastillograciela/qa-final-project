
import { expect } from '@playwright/test';

export class ToolshopHomePage {

    constructor(page) {
        this.page = page;

        // Selectores
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.productNames = page.locator('[data-test="product-name"]');
    }

    // Abrir página principal
    async open() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }

    // Buscar producto
    async searchProduct(product) {
        await this.searchInput.fill(product);
        await this.searchButton.click();
    }

    // Filtrar por categoría
    
async filterByCategory(categoryName) {

    // Buscar la categoría únicamente dentro del panel de filtros
    const category = this.page
        .locator('#filters')
        .getByText(categoryName, { exact: true });

    // Validar que la categoría esté visible
    await expect(category).toBeVisible();

    // Seleccionar la categoría
    await category.click();
}


    // Obtener cantidad de productos
    async getProductCount() {
        return await this.productNames.count();
    }

    // Obtener nombres de productos
    async getProductNames() {
        return await this.productNames.allTextContents();
    }

}
