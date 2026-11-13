// Points this checkout at your own Ride Ops app.
//
//   npm run rescope -- <path-to-your-project>
//
// Reads `scope` and `scopeId` from the now.config.json in your project (the one
// `now-sdk init` made in episode 2-8) and rewrites this tag to use them: table
// names, roles, properties, API paths, keys.ts, the types in @types, and
// now.config.json. After that, `npm run build` and `npm run deploy` install the
// tag over your app, on your instance.
//
// Safe to run more than once. Nothing outside this folder is touched.
// Episode 2-10 walks through it.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))

// The scope every tag ships with. Kept here so a half-edited checkout still converts.
const SHIPPED_SCOPE = 'x_679488_rideops'

// Folders that hold installs, build output, or the written guides (which describe what is on screen).
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'target', '.now', 'your-turn'])
const SKIP_FILES = new Set(['README.md', 'rescope.mjs', 'package-lock.json'])

const SCOPE_SHAPE = /^x_[a-z0-9]+_[a-z0-9_]+$/
const SYS_ID_SHAPE = /^[0-9a-f]{32}$/

function fail(message, hint) {
    console.error(`\nrescope: ${message}`)
    if (hint) console.error(`\n${hint}`)
    console.error('')
    process.exit(1)
}

function readConfig(file, whose) {
    let text
    try {
        text = fs.readFileSync(file, 'utf8').replace(/^﻿/, '')
    } catch (e) {
        fail(`could not read ${file} (${e.code ?? e.message}).`)
    }
    try {
        return { text, json: JSON.parse(text) }
    } catch (e) {
        fail(`${whose} now.config.json is not valid JSON: ${e.message}`, `File: ${file}`)
    }
}

function checkScope(scope, file) {
    const where = `File: ${file}`
    if (typeof scope !== 'string' || scope === '')
        fail('your now.config.json has no "scope".', `${where}\nIt should look like "scope": "x_12345_rideops". Run now-sdk init again if the file is damaged (episode 2-8).`)
    if (scope.length > 18)
        fail(`the scope "${scope}" is ${scope.length} characters. A scope can be 18 at most.`, where)
    if (!SCOPE_SHAPE.test(scope))
        fail(
            `the scope "${scope}" does not look like an app scope.`,
            `${where}\nA scope is x_, your vendor prefix, an underscore, then a name, in lowercase letters, digits and underscores.\nExample: x_12345_rideops`,
        )
}

function walk(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
            if (!SKIP_DIRS.has(entry.name)) walk(full, out)
        } else if (entry.isFile()) {
            if (dir === HERE && SKIP_FILES.has(entry.name)) continue
            out.push(full)
        }
    }
    return out
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function main() {
    const arg = process.argv[2]
    if (!arg || arg === '-h' || arg === '--help') {
        const usage = 'Usage: npm run rescope -- <path-to-your-project>\n\nExample: npm run rescope -- ../ride-ops'
        if (arg) {
            console.log(usage)
            return
        }
        fail('tell me where your own Ride Ops project is.', usage)
    }

    // ---- this checkout
    const hereFile = path.join(HERE, 'now.config.json')
    if (!fs.existsSync(hereFile))
        fail('this tag has no project yet, so there is nothing to rescope.', 'The first tag with a project is ep-2-8. Try: git checkout ep-2-8')
    const here = readConfig(hereFile, "this repo's")

    // ---- your project
    let target = path.resolve(process.cwd(), arg)
    if (!fs.existsSync(target)) fail(`there is nothing at ${target}`, 'Pass the folder you ran now-sdk init in (episode 2-8).')
    if (fs.statSync(target).isFile() && path.basename(target) === 'now.config.json') target = path.dirname(target)
    if (!fs.statSync(target).isDirectory()) fail(`${target} is not a folder.`, 'Pass the folder you ran now-sdk init in (episode 2-8).')
    if (fs.realpathSync(target) === fs.realpathSync(HERE))
        fail('that path is this repo.', 'Pass the path to your own project, the one you created with now-sdk init in episode 2-8.')
    const yourFile = path.join(target, 'now.config.json')
    if (!fs.existsSync(yourFile))
        fail(`no now.config.json in ${target}`, 'That file is written by now-sdk init. Pass the folder you ran init in (episode 2-8).')
    const yours = readConfig(yourFile, 'your')

    const scope = yours.json.scope
    const scopeId = yours.json.scopeId
    checkScope(scope, yourFile)
    if (typeof scopeId !== 'string' || !SYS_ID_SHAPE.test(scopeId))
        fail(
            `the scopeId in your now.config.json should be 32 hex characters, found ${JSON.stringify(scopeId)}.`,
            `File: ${yourFile}`,
        )

    // ---- what to replace: the scope in this checkout's config, plus the shipped one
    const current = here.json.scope
    const oldScopes = [...new Set([current, SHIPPED_SCOPE])].filter((s) => typeof s === 'string' && s && s !== scope)
    // Longest first, and never match inside a longer identifier (x_1_ride must not hit ax_1_ride).
    oldScopes.sort((a, b) => b.length - a.length)
    const pattern = oldScopes.length ? new RegExp(`(?<![A-Za-z0-9_])(?:${oldScopes.map(escapeRegExp).join('|')})`, 'g') : null

    const changed = []
    let total = 0
    if (pattern) {
        for (const file of walk(HERE)) {
            if (file === hereFile) continue
            const buf = fs.readFileSync(file)
            if (buf.includes(0)) continue // binary
            const before = buf.toString('utf8')
            let count = 0
            const after = before.replace(pattern, () => (count++, scope))
            if (!count) continue
            fs.writeFileSync(file, after)
            changed.push([path.relative(HERE, file).split(path.sep).join('/'), `${count} replacement${count === 1 ? '' : 's'}`])
            total += count
        }
    }

    // ---- now.config.json: scope and scopeId, formatting left alone
    const fields = []
    let config = here.text
    if (here.json.scope !== scope) {
        config = config.replace(/("scope"\s*:\s*)"[^"]*"/, `$1"${scope}"`)
        fields.push('scope')
    }
    if (here.json.scopeId !== scopeId) {
        config = config.replace(/("scopeId"\s*:\s*)"[^"]*"/, `$1"${scopeId}"`)
        fields.push('scopeId')
    }
    if (fields.length) {
        const check = JSON.parse(config)
        if (check.scope !== scope || check.scopeId !== scopeId)
            fail('could not update now.config.json in this repo.', `Set "scope" to "${scope}" and "scopeId" to "${scopeId}" by hand in ${hereFile}`)
        fs.writeFileSync(hereFile, config)
        changed.unshift(['now.config.json', fields.join(', ')])
    }

    // ---- report
    const from = current === scope ? scope : current
    if (!changed.length) {
        console.log(`\nAlready on ${scope} (scopeId ${scopeId}). Nothing to change.`)
    } else {
        console.log(`\nRescoped ${from} -> ${scope}\n`)
        const width = Math.max(...changed.map(([f]) => f.length))
        for (const [file, what] of changed) console.log(`  ${file.padEnd(width)}  ${what}`)
        console.log(`\n${changed.length} file${changed.length === 1 ? '' : 's'} changed, ${total} replacement${total === 1 ? '' : 's'}.`)
    }
    console.log(`
Next:
  npm install
  npm run build
  npm run deploy

If your app already holds your own work, a plain deploy adds the tag's records next to yours.
To make the instance match the tag exactly, uninstall and reinstall in one step.
It deletes the app's records and data first:
  npm run deploy -- --reinstall

These are local edits on top of the tag. Before you check out another tag, undo them:
  git restore .
Then check out the tag and run rescope again.
`)
}

main()
