const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');
const chrome = require('selenium-webdriver/chrome');

(async function demoBlazeMiniProject() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://www.demoblaze.com/');

        await driver.wait(until.elementLocated(By.linkText('Laptops')), 10000);
        let laptopsCategory = await driver.findElement(By.linkText('Laptops'));
        await laptopsCategory.click();

        await driver.sleep(3000);

        let products = await driver.findElements(By.css('.card-title a'));
        for (let i = 0; i < Math.min(5, products.length); i++) {
            let name = await products[i].getText();
            console.log(`Toode ${i + 1}: ${name}`);
        }

        let screenshot = await driver.takeScreenshot();
        fs.writeFileSync('demoblaze_laptops.png', screenshot, 'base64');
        console.log('Ekraanipilt salvestatud: demoblaze_laptops.png');
    } finally {
        await driver.quit();
    }
})();