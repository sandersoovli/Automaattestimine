const { Builder, By, until } = require('selenium-webdriver');
const fs = require('fs');
const path = require('path');

(async function parabankRegisterSpecialChars() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        console.log("Avan Parabanki registreerimise lehe...");
        await driver.get('https://parabank.parasoft.com/parabank/register.htm');

        console.log("Täidan registreerimisvormi...");
        await driver.findElement(By.id('customer.firstName')).sendKeys('Selenium');
        await driver.findElement(By.id('customer.lastName')).sendKeys('User');
        await driver.findElement(By.id('customer.address.street')).sendKeys('123 Test Street');
        await driver.findElement(By.id('customer.address.city')).sendKeys('Testville');
        await driver.findElement(By.id('customer.address.state')).sendKeys('TestState');
        await driver.findElement(By.id('customer.address.zipCode')).sendKeys('12345');
        await driver.findElement(By.id('customer.phoneNumber')).sendKeys('123-456-7890');
        await driver.findElement(By.id('customer.ssn')).sendKeys('123-45-6789');

        // Genereeri alati unikaalne kasutajanimi koos erimärkidega
        let specialChars = 'äöüõ';
        let username = `selenium${specialChars}${Date.now()}`;
        await driver.findElement(By.id('customer.username')).sendKeys(username);
        await driver.findElement(By.id('customer.password')).sendKeys('TestPassword123');
        await driver.findElement(By.id('repeatedPassword')).sendKeys('TestPassword123');

        console.log("Vajutan Register...");
        await driver.findElement(By.css('input[value="Register"]')).click();

        // Oota kinnitussõnumit
        console.log("Ootan kinnitussõnumit...");
        await driver.wait(until.elementLocated(By.css('#rightPanel > p')), 20000);
        let successMsg = await driver.findElement(By.css('#rightPanel > p')).getText();
        console.log("Konto loodud sõnum:", successMsg);
        console.log("Kasutajanimi:", username);

        // Kontrolli, kas konto tõesti loodud
        if (successMsg.toLowerCase().includes("successfully")) {
            console.log("Konto edukalt loodud. Avan Accounts Overview...");

            await driver.wait(until.elementLocated(By.linkText('Accounts Overview')), 10000);
            await driver.findElement(By.linkText('Accounts Overview')).click();

            await driver.wait(until.titleContains('ParaBank'), 5000);

            // Loo kaust ekraanipiltide salvestamiseks
            const screenshotDir = path.join(__dirname, 'screenshots');
            if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir);

            // Tee ekraanipilt
            let screenshotPath = path.join(screenshotDir, `account_overview_${Date.now()}.png`);
            let screenshot = await driver.takeScreenshot();
            fs.writeFileSync(screenshotPath, screenshot, 'base64');
            console.log("Ekraanipilt salvestatud:", screenshotPath);
        } else {
            console.log("Konto ei loodud, ekraanipilti ei tehta.");
        }

    } finally {
        console.log("Sulgen brauseri...");
        await driver.quit();
    }
})();
