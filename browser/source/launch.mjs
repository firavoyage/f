import {chromium} from '/home/fira/.bun/install/global/node_modules/patchright'

let profile = '/home/fira/.browser/data/profile/default'
let port = 9222

function capture(page) {
  page.on('request', request => {
    console.log(`> ${request.method()} ${request.url()}`)
  })
  page.on('response', response => {
    console.log(`< ${response.status()} ${response.url()}`)
  })
  page.on('requestfailed', request => {
    console.log(`! ${request.url()} ${request.failure()?.errorText}`)
  })
}

let context = await chromium.launchPersistentContext(profile, {
  headless: false,
  args: [`--remote-debugging-port=${port}`],
})

context.on('page', capture)
for (let page of context.pages()) capture(page)

if (context.pages().length == 0) await context.newPage()

console.log(`debug bridge: http://127.0.0.1:${port}`)
console.log(`websocket: ws://127.0.0.1:${port}/json/version`)

process.on('SIGINT', async () => {
  await context.close()
  process.exit(0)
})
