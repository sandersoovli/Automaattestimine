const { Builder, By, until } = require('selenium-webdriver');
(async function addRemoveElements(){
    let driver = await new Builder().forBrowser('chrome').build();

    try{
        await driver.get('https://practice.expandtesting.com/add-remove-elements');

        await driver.wait(until.elementLocated(By.xpath("//button[text()='Add Element']")), 10000);

        let addButton = await driver.findElement(By.xpath("//Button[text()='Add Element']"));

        for (let i = 0; i < 5; i++) {
            await addButton.click();
        }

        console.log("Nuppu 'Add Element' vajutatud 5 korda");

        let deleteButtons = await driver.findElements(By.css('added-manually'));

        for (let btn of deleteButtons) {
            await btn.click();
        }

        console.log("Kõik lisatud elemendid kustutatud");
    } finally {
        await driver.quit();
    }
})();