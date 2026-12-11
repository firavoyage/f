#!/bin/sh
cd "$(dirname "$0")/.." || exit 1
files=$(find source/action/test -name '*.ts' ! -name 'helper.ts' -print | sed 's#^#./#'; find source -name '*.test.ts' -print | sed 's#^#./#')
bun test $files
