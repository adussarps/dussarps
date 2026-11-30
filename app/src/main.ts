import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { App, parseHashToTab } from "./components/App.ts"
import "./styles.css"

const rootEl = document.getElementById("app")
if (rootEl) {
  const initialTab = parseHashToTab(window.location.hash)
  const Main = BrowserHost.mount(App, { initialTab }, rootEl)
  Layer.launch(Main).pipe(Effect.runFork)
}
