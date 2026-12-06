#!/bin/sh
# Fail if a full HTML page (has <head>) lacks the shared analytics script.
rc=0
for f in $(git ls-files '*.html'); do
  grep -qiP '<head(\s[^>]*)?>' "$f" || continue
  grep -q '/static/analytics.js' "$f" || { echo "missing analytics: $f"; rc=1; }
  [ "$f" = index.html ] || grep -q '/static/layout.js' "$f" || { echo "missing layout: $f"; rc=1; }
done
exit $rc
