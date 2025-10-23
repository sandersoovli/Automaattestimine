// exercise2.js
const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async function getWikipediaTitle() {
    // Loo Chrome brauseri instants
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // Ava Wikipedia Seleniumi leht
        await driver.get('https://en.wikipedia.org/wiki/Selenium_(software)');

        // Võta lehe pealkiri
        let title = await driver.getTitle();

        // Prindi pealkiri terminali
        console.log('Lehe pealkiri on:', title);
    } finally {
        // Sule brauser
        await driver.quit();
    }
})();
