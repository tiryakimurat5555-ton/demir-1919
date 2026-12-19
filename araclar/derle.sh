#!/bin/sh
# web-kaynak → assets/web (oyun tek bir klasik betiğe paketlenir; file:// üzerinde modül sorunu olmasın)
set -e
cd "$(dirname "$0")/.."
mkdir -p assets/web/ses
bun build web-kaynak/oyun.js --outfile assets/web/oyun.js --format=iife --minify --target=browser
cp web-kaynak/index.html assets/web/index.html
ls -la assets/web
