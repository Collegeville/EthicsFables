#!/usr/bin/env node
// Is EthicsFables ready to publish? node tools/ready.js
// Ready means puzzles/bank.js (reviewed questions only) has reviewed puzzles: Unlimited plays as
// soon as it does, and daily puzzles appear from LAUNCH_DAY (the site build publishes only days
// through today). The Publish workflow deploys only when this says ready, so the live site never
// shows drafts and never goes up empty. Writes ready=true or ready=false for GitHub Actions.
'use strict';
const { appendFileSync } = require('node:fs');
const Fables = require('../fables-core/fables.js');
const { loadBank, FILES } = require('./build-bank.js');

const today = Fables.today(new Date(), 'America/Chicago');
const bank = loadBank(FILES.bank.file, FILES.bank.variable);
const ready = (bank?.unlimited ?? []).length > 0;
const dailyToday = (bank?.daily ?? []).some((d) => Fables.dayNumber(d.date) <= Fables.dayNumber(today));
console.log(ready
  ? `Ready: ${bank.unlimited.length} Unlimited and ${bank.daily.length} daily puzzles of reviewed questions${dailyToday ? '' : `; the first daily puzzle is ${bank.daily[0]?.date}`}.`
  : 'Not ready to publish: no reviewed puzzle yet. Review questions, set LAUNCH_DAY in tools/build-bank.js, and rebuild the bank.');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `ready=${ready}\n`);
