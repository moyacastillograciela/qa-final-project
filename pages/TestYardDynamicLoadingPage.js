
export class TestYardDynamicLoadingPage {

    constructor(page) {
        this.page = page;

        this.startButton = page.getByTestId('start-hidden');

        this.dynamicContent = page.getByTestId('finish-hidden');
    }

    async open() {
        await this.page.goto(
            'https://testyard.onrender.com/practice/dynamic-loading'
        );
    }

    async startLoading() {
        await this.startButton.click();
    }

}
