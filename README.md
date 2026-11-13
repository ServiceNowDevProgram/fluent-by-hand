# Fluent by Hand: Ride Ops

The companion repo for **Fluent by Hand**, a video series from the ServiceNow Developer Program on writing ServiceNow Fluent and running the `now-sdk` CLI yourself.

Every episode adds one piece to **Ride Ops**, a made-up app we build together for an imaginary theme park (rides, daily inspections, closures, and live wait times), and ends with a **Your Turn** challenge. This repo holds the answer to each one.

> You are looking at `ep-0-1`: Ride Ops at the end of episode 0-1. Start with [`your-turn/0-1.md`](your-turn/0-1.md).

## How the repo is laid out

There is one git tag per episode, named `ep-` plus the episode number: `ep-0-1`, `ep-1-2`, ... `ep-9-47`.

A tag holds Ride Ops as it stands **at the end of that episode**: everything built on screen, plus the Your Turn solution. Each tag also carries a guide for every episode up to that point, in [`your-turn/`](your-turn).

| You want to | Check out |
|---|---|
| Compare your finished Your Turn with the solution | that episode's tag, for example `ep-4-15` |
| Start an episode from a known-good state | the tag of the episode before it |
| See the finished app | `main` (the same as `ep-9-47`) |

## Using it

Clone once:

```bash
git clone https://github.com/ServiceNowDevProgram/fluent-by-hand.git
cd fluent-by-hand
```

Then, for each episode:

1. Watch the episode straight through. It is about three minutes and fast on purpose, so do not try to type along. Episode 0-2 explains the routine.
2. Build it yourself in your own Ride Ops project. That episode's section of the [full written series](https://devlink.sn/FluentByHand) (also linked in every video description) has every step and code you can copy.
3. Do the Your Turn. The challenge is also written down in `your-turn/<episode>.md`.
4. Check out that episode's tag and compare.

```bash
git tag                          # list every episode tag
git checkout ep-4-15             # Ride Ops at the end of episode 4-15
git diff ep-4-15 ep-4-16         # everything episode 4-16 added
git diff ep-4-15 ep-4-16 --stat  # just the file names
git switch main                  # back to the finished app
```

`git checkout` on a tag puts you in a "detached HEAD" state. That is expected: you are looking at a snapshot. `git switch main` takes you back.

You do not need git to read a solution. On GitHub, pick a tag from the branch dropdown, or open `https://github.com/ServiceNowDevProgram/fluent-by-hand/tree/ep-4-15`.

## What you need

- A ServiceNow personal developer instance (PDI) you can log in to as admin. Episode 0-2 covers this.
- Node.js and the ServiceNow SDK, `@servicenow/sdk` 4.14 or later. Episode 2-6 covers the install.
- A credential saved with `now-sdk auth`. Episode 2-7 covers it.

The first tag with a project in it is `ep-2-8`. The tags before it hold guides only.

## Building a tag yourself

```bash
npm install
npm run build     # now-sdk build
npm run deploy    # now-sdk install, to your default credential
```

Two things to know before you install a tag on your own instance:

- **Scope.** The tags use the scope `x_679488_rideops`, the one you see on screen. In episode 2-8 you created Ride Ops with your own scope, which has your own vendor prefix. A PDI only installs apps that carry its own prefix, so run `npm run rescope -- <path-to-your-project>` first. It reads `scope` and `scopeId` from your project's `now.config.json` and rewrites the tag to match, so build and deploy install it over your app. Episode 2-10 walks through it. If you only want to compare, read the files or use `git diff` and mentally swap the prefix.
- **Demo data.** The seed rides reference the user `abel.tuter` as ride lead, and `refs.now.ts` references the group `Hardware`. Both ship with the demo data on a PDI.

## Episodes

### Group 0: Intro

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 0-1 | [Fluent by Hand: what this series is and how it pairs with Build Anywhere](https://www.youtube.com/watch?v=V8ZpgJbXZa4) | `ep-0-1` | [your-turn/0-1.md](your-turn/0-1.md) |
| 0-2 | How to use this series: watch first, then build it yourself | `ep-0-2` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-0-2/your-turn/0-2.md) |

### Group 1: What Fluent Is

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 1-2 | [What is ServiceNow Fluent? Metadata as code](https://www.youtube.com/watch?v=Xbc1-_Qoo4g) | `ep-1-2` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-1-2/your-turn/1-2.md) |
| 1-3 | [What happens when you build: `.now.ts` → XML → instance](https://www.youtube.com/watch?v=7YeGnECM6PA) | `ep-1-3` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-1-3/your-turn/1-3.md) |
| 1-4 | [Fluent vs Studio vs update sets: what's the source of truth?](https://www.youtube.com/watch?v=uV3T0rxpWiM) | `ep-1-4` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-1-4/your-turn/1-4.md) |
| 1-5 | [Anatomy of your first `.now.ts` file](https://www.youtube.com/watch?v=5hx7HR8r-a4) | `ep-1-5` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-1-5/your-turn/1-5.md) |

### Group 2: Setup by Hand

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 2-6 | Install Node, the SDK, and the Fluent VS Code extension | `ep-2-6` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-2-6/your-turn/2-6.md) |
| 2-7 | `now-sdk auth`: basic vs OAuth, aliases, MFA | `ep-2-7` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-2-7/your-turn/2-7.md) |
| 2-8 | `now-sdk init` and the project structure | `ep-2-8` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-2-8/your-turn/2-8.md) |
| 2-9 | The build/install loop (`build`, `install`, `clean`, `pack`) | `ep-2-9` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-2-9/your-turn/2-9.md) |
| 2-10 | Using the companion repo: tags, `git diff`, and the rescope script | `ep-2-10` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-2-10/your-turn/2-10.md) |

### Group 3: Fluent Fundamentals

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 3-11 | `Now.ID` and `keys.ts`: how Fluent tracks identity | `ep-3-11` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-3-11/your-turn/3-11.md) |
| 3-12 | `Now.ref`, `Now.include`, `Now.attach` | `ep-3-12` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-3-12/your-turn/3-12.md) |
| 3-13 | Just enough TypeScript for Fluent (for ES5 ServiceNow devs) | `ep-3-13` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-3-13/your-turn/3-13.md) |
| 3-14 | Reading the API reference and `now-sdk explain`, no AI | `ep-3-14` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-3-14/your-turn/3-14.md) |

### Group 4: Data Model

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 4-15 | Your first Table | `ep-4-15` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-4-15/your-turn/4-15.md) |
| 4-16 | Column types: string, choice, reference, integer, date | `ep-4-16` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-4-16/your-turn/4-16.md) |
| 4-17 | Extending task, auto-numbering, and table options | `ep-4-17` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-4-17/your-turn/4-17.md) |
| 4-18 | The Record API: seed data and choices | `ep-4-18` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-4-18/your-turn/4-18.md) |
| 4-19 | Lists, forms, and the application menu | `ep-4-19` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-4-19/your-turn/4-19.md) |

### Group 5: Security

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 5-20 | Roles | `ep-5-20` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-5-20/your-turn/5-20.md) |
| 5-21 | ACLs | `ep-5-21` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-5-21/your-turn/5-21.md) |
| 5-22 | Cross-scope privileges | `ep-5-22` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-5-22/your-turn/5-22.md) |

### Group 6: Server Logic

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 6-23 | Business rules | `ep-6-23` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-23/your-turn/6-23.md) |
| 6-24 | Script includes | `ep-6-24` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-24/your-turn/6-24.md) |
| 6-25 | JavaScript modules in `src/server` | `ep-6-25` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-25/your-turn/6-25.md) |
| 6-26 | TypeScript on the server with `@servicenow/glide` types | `ep-6-26` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-26/your-turn/6-26.md) |
| 6-27 | Using third-party npm libraries | `ep-6-27` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-27/your-turn/6-27.md) |
| 6-28 | System properties | `ep-6-28` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-28/your-turn/6-28.md) |
| 6-29 | Script actions and events | `ep-6-29` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-29/your-turn/6-29.md) |
| 6-30 | Scripted REST API | `ep-6-30` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-6-30/your-turn/6-30.md) |

### Group 7: Client & UI

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 7-31 | Client scripts | `ep-7-31` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-31/your-turn/7-31.md) |
| 7-32 | UI policies | `ep-7-32` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-32/your-turn/7-32.md) |
| 7-33 | UI actions | `ep-7-33` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-33/your-turn/7-33.md) |
| 7-34 | UI pages: the basics | `ep-7-34` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-34/your-turn/7-34.md) |
| 7-35 | A React UI page (`init --template partial.typescript.react`) | `ep-7-35` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-35/your-turn/7-35.md) |
| 7-36 | Service Portal widgets | `ep-7-36` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-7-36/your-turn/7-36.md) |

### Group 8: Process & Automation

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 8-37 | Flow API: triggers and actions | `ep-8-37` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-8-37/your-turn/8-37.md) |
| 8-38 | Flow logic and data | `ep-8-38` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-8-38/your-turn/8-38.md) |
| 8-39 | Email notifications | `ep-8-39` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-8-39/your-turn/8-39.md) |
| 8-40 | Catalog item and variables | `ep-8-40` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-8-40/your-turn/8-40.md) |
| 8-41 | SLAs | `ep-8-41` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-8-41/your-turn/8-41.md) |

### Group 9: Testing & Lifecycle

| Episode | Title | Tag | Guide |
|---|---|---|---|
| 9-42 | ATF tests in Fluent | `ep-9-42` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-42/your-turn/9-42.md) |
| 9-43 | `dependencies` and `download`: using other scopes' types | `ep-9-43` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-43/your-turn/9-43.md) |
| 9-44 | `transform`: converting an existing app and two-way sync | `ep-9-44` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-44/your-turn/9-44.md) |
| 9-45 | Git and CI: headless `install` with `SN_SDK_*` env vars | `ep-9-45` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-45/your-turn/9-45.md) |
| 9-46 | Troubleshooting: `keys.ts` conflicts, global APIs in `src/server`, frozen keys | `ep-9-46` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-46/your-turn/9-46.md) |
| 9-47 | Wrap-up: you built Ride Ops by hand, now hand it to an agent | `ep-9-47` | [on GitHub](https://github.com/ServiceNowDevProgram/fluent-by-hand/blob/ep-9-47/your-turn/9-47.md) |

## Questions and fixes

If a solution does not build on a current SDK, or a guide is unclear, open an issue on this repo.
