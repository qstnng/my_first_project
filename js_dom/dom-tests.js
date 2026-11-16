function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    const div = document.createElement("div");
    div.className = `test-result ${isEqual ? "success" : "error"}`;
    div.innerHTML = `<strong>${testName}</strong> ${isEqual ? "✅" : "❌"}<br>Ожидалось: ${JSON.stringify(expected)}<br>Получено: ${JSON.stringify(actual)}`;
    document.getElementById("testResults").appendChild(div);
    console.log(testName, isEqual ? "✅" : "❌", { expected, actual });
}

function runAllTests() {
    const container = document.getElementById("container");

    // createElement
    const p = createElement("p", "Новый параграф", "text");
    runTest("createElement: tag", p.tagName, "P");
    runTest("createElement: text", p.textContent, "Новый параграф");
    runTest("createElement: class", p.className, "text");

    // appendTo
    appendTo(container, p);
    runTest("appendTo: добавлен в конец", container.lastElementChild === p, true);

    // insertBefore
    const first = container.firstElementChild;
    const span = createElement("span", "Вставлен");
    insertBefore(container, span, first);
    runTest("insertBefore: перед первым", container.firstElementChild === span, true);

    // removeElement
    removeElement(span);
    runTest("removeElement: удалён", container.contains(span), false);

    // replaceElement
    const newP = createElement("p", "Заменён");
    replaceElement(p, newP);
    runTest("replaceElement: заменён", container.contains(newP) && !container.contains(p), true);

    // cloneElement
    const cloned = cloneElement(newP);
    runTest("cloneElement: текст совпадает", cloned.textContent, "Заменён");
    runTest("cloneElement: это другой узел", cloned !== newP, true);

    // setText
    setText(newP, "Обновлён");
    runTest("setText: изменён", newP.textContent, "Обновлён");

    // toggleClass
    toggleClass(newP, "highlight");
    runTest("toggleClass: добавлен", newP.classList.contains("highlight"), true);
    toggleClass(newP, "highlight");
    runTest("toggleClass: убран", newP.classList.contains("highlight"), false);

    // findAll
    const paras = findAll(container, "p");
    runTest("findAll: массив", Array.isArray(paras), true);
    runTest("findAll: длина > 0", paras.length > 0, true);

    // setAttribute
    setAttribute(newP, "data-id", "42");
    runTest("setAttribute: установлен", newP.getAttribute("data-id"), "42");

    // clearElement
    const temp = createElement("div");
    temp.appendChild(createElement("span", "a"));
    temp.appendChild(createElement("span", "b"));
    clearElement(temp);
    runTest("clearElement: пуст", temp.childNodes.length, 0);

    // moveElement
    const target = document.getElementById("sandbox");
    moveElement(newP, target);
    runTest("moveElement: перемещён", target.contains(newP), true);

    // countChildren
    const list = document.getElementById("list");
    runTest("countChildren(#list)", countChildren(list), 3);

    // closestParent
    const li = list.querySelector("li");
    runTest("closestParent: находит ul", closestParent(li, "ul") === list, true);

    // createList
    const holder = createElement("div");
    const ul = createList(["a", "b", "c"], holder);
    runTest("createList: 3 элемента", ul.children.length, 3);
    runTest("createList: первый текст", ul.children[0].textContent, "a");
}

document.addEventListener("DOMContentLoaded", runAllTests);