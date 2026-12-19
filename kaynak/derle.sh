#!/bin/sh
# Deneme derlemesi + prototip (canlı index.html değişmez)
set -e
cd "$(dirname "$0")"
python3 build.py
python3 protobuild.py
echo "prototip: kaynak/prototip/index.html"
