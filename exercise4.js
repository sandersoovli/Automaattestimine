const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');
const chrome = require('selenium-webdriver/chrome');

(async function DuckDuckGoSearch() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://duckduckgo.com/');

        // Oota, kuni otsingukast ilmub
        await driver.wait(until.elementLocated(By.name('q')), 10000);
        let searchBox = await driver.findElement(By.name('q'));
        await searchBox.sendKeys('Selenium WebDriver', Key.RETURN);

        // Oota, kuni tulemused ilmuvad (kasutades uut stabiilset selectorit)
        await driver.wait(until.elementsLocated(By.css('a[data-testid="result-title-a"]')), 15000);

        // Leia esimesed 3 tulemust
        let results = await driver.findElements(By.css('a[data-testid="result-title-a"]'));
        for (let i = 0; i < Math.min(3, results.length); i++) {
            let text = await results[i].getText();
            console.log(`Tulemus ${i + 1}: ${text}`);
        }

        // Tee ekraanipilt
        let screenshot = await driver.takeScreenshot();
        fs.writeFileSync('duckduckgo_search.png', screenshot, 'base64');
        console.log('Ekraanipilt salvestatud: duckduckgo_search.png');

    } finally {
        await driver.quit();
    }
})();
