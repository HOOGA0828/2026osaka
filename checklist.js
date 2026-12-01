"use strict";

const storageNotice = document.querySelector("#checklist-notice");
const storagePrefix = "osaka2026:checklist:";

for (const checkbox of document.querySelectorAll(".activity-check")) {
    const storageKey = storagePrefix + checkbox.id;

    try {
        checkbox.checked = localStorage.getItem(storageKey) === "1";
    } catch {
        storageNotice.hidden = false;
    }

    checkbox.addEventListener("change", () => {
        try {
            if (checkbox.checked) {
                localStorage.setItem(storageKey, "1");
            } else {
                localStorage.removeItem(storageKey);
            }
        } catch {
            storageNotice.hidden = false;
        }
    });
}
