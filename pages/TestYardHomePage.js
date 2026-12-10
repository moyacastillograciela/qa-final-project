
export class TestYardHomePage {

    constructor(page) {
        this.page = page;

        this.heading = page.getByRole('heading', {
            name: /free qa practice website/i
        });
    }

    async open() {
        await this.page.goto('https://testyard.onrender.com/');
    }

}
