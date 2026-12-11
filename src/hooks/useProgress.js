import { useSyncExternalStore } from "react";
import { readSaved, save } from "./storage";

// Finished bootcamp days, as slugs. Saved in this browser only.
const KEY = "bootcampDone"
let saved = readSaved(KEY, [])
let done = Array.isArray(saved) ? saved : []
let listeners = new Set()

let subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
}

let toggleDay = (slug) => {
    done = done.includes(slug) ? done.filter(s => s !== slug) : [...done, slug]
    save(KEY, done)
    listeners.forEach(listener => listener())
}

// Every component that uses this updates when a day is marked
export let useProgress = () => ({ done: useSyncExternalStore(subscribe, () => done), toggleDay })
