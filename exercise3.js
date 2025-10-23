const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async function fillForm() {
    //loo Chrome brauser
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        //ava W3School demo vormi leht
        await driver.get('https://www.w3schools.com/html/html_forms.asp');

        //leia eesnimi sisendiväli ja kirjuta oma eesnimi
        let firstNameInput = await driver.findElement(By.name('firstname'));
        await firstNameInput.sendKeys('Sander');

        //leia perekonnanimi sisendiväli ja kirjuta oma perekonnanimi
        let lastNameInput = await driver.findElement(By.name('lastname'));
        await lastNameInput.sendKeys('Soovali');

        // Esita vorm (vajuta Enter või klõpsa Submit)
        await lastNameInput.sendKeys(Key.RETURN); // Enter

        // Prindi terminali sõnum
        console.log('Vorm on esitatud!');
        } finally {
        // Sule brauser
        await driver.quit();
    }   
})();