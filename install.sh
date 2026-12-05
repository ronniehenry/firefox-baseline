#!/usr/bin/env bash

set -euo pipefail

FIREFOX_CONFIG_DIR="$HOME/.config/mozilla/firefox"

PROFILE_DIR="$(
    find "$FIREFOX_CONFIG_DIR" \
        -maxdepth 1 \
        -type d \
        -name '*.default-release' \
        | head -n1
)"

if [[ -z "$PROFILE_DIR" ]]; then
    echo "Firefox profile not found."
    exit 1
fi

cp user.js "$PROFILE_DIR/user.js"

echo "Firefox configuration installed to:"
echo "  $PROFILE_DIR/user.js"
echo
echo "Restart Firefox to apply changes."
