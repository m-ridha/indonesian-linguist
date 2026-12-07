#!/usr/bin/env node
'use strict';

const auditor = require('../skills/indonesian-linguist/scripts/audit-id.js');

module.exports = auditor;

if (require.main === module) {
  auditor.runCli();
}
