const {Builder, By, until} = require('selenium-webdriver');

(async function sauceDemoLogin() {
    let driver = await new Builder().forBrowser('chrome').build();

    try{
        await driver.get('https://saucedemo.com/');

        await driver.wait(until.elementLocated(By.id('user-name')), 10000);
        let usernameInput = await driver.findElement(By.id('user-name'));
        await usernameInput.sendKeys('standard_user');

        let passwordInput = await driver.findElement(By.id('password'));
        await passwordInput.sendKeys('secret_sauce');

        let loginButton = await driver.findElement(By.id('login-button'));
        await loginButton.click();

       await driver.wait(until.elementLocated(By.css('.inventory_item_name')), 10000);

        let products = await driver.findElements(By.css('.inventory_item_name'));
        console.log("Toodete nimed pärast sisselogimist:");
        for (let i = 0; i < products.length; i++) {
            let name = await products[i].getText();
            console.log(`Toode ${i + 1}: ${name}`);
        }
    }finally {
        await driver.quit();
    }
})();