
export class TestYardDropdownsPage {

    constructor(page) {
        this.page = page;

        this.dropdown = page.locator('select').first();
    }

    async open() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/dropdowns'
        );
    }

    async selectOptionByIndex(index) {
        await this.dropdown.selectOption({
            index: index
        });
    }

    async getSelectedValue() {
        return await this.dropdown.inputValue();
    }

}
