// localStorage that never throws: it can be blocked or full in some browsers
export let readSaved = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
        return fallback
    }
}

export let save = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value))
    } catch {
        // not saved; the site still works until the page is closed
    }
}
