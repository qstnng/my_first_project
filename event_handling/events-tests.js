function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    console.log(`${testName}: ${isEqual ? "OK" : "FAIL"}`, { expected, actual });

    const div = document.createElement("div");
    div.className = `test-result ${isEqual ? "success" : "error"}`;
    div.innerHTML = `<strong>${testName}</strong> ${isEqual ? "✅" : "❌"}<br>Ожидалось: ${JSON.stringify(expected)}<br>Получено: ${JSON.stringify(actual)}`;
    document.querySelector("#tasks-section").appendChild(div);
}

function runEventTests() {
    console.log("Запуск тестов событий");

    runTest("basic-btn существует", !!document.getElementById("basic-btn"), true);
    runTest("key-input существует", !!document.getElementById("key-input"), true);
    runTest("item-list существует", !!document.getElementById("item-list"), true);
    runTest("prevent-link существует", !!document.getElementById("prevent-link"), true);
    runTest("trigger-custom существует", !!document.getElementById("trigger-custom"), true);

    const basicBtn = document.getElementById("basic-btn");
    const basicOutput = document.getElementById("basic-output");
    const before = basicOutput.textContent;
    basicBtn.click();
    runTest("click изменил статус", basicOutput.textContent !== before, true);

    const keyInput = document.getElementById("key-input");
    const keyOutput = document.getElementById("key-output");
    keyInput.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
    runTest("keydown обработан", keyOutput.textContent.includes("a"), true);

    const task5 = document.getElementById("task5");
    let received = null;
    const handler = (e) => { received = e.detail.message; };
    task5.addEventListener("myCustomEvent", handler);
    task5.dispatchEvent(new CustomEvent("myCustomEvent", { detail: { message: "test" } }));
    runTest("кастомное событие получено", received, "test");
    task5.removeEventListener("myCustomEvent", handler);

    const itemList = document.getElementById("item-list");
    const initialCount = itemList.children.length;
    const delBtn = itemList.querySelector(".item .delete");
    delBtn.click();
    runTest("делегирование: элемент удалён", itemList.children.length, initialCount - 1);

    const link = document.getElementById("prevent-link");
    let prevented = false;
    link.addEventListener("click", (e) => {
        prevented = e.defaultPrevented;
    });
    link.click();
    runTest("preventDefault ссылки сработал", prevented, true);

    console.log("Тесты событий завершены");
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(runEventTests, 50);
});