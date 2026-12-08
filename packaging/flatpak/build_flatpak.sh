#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"

APP_ID=io.github.moritz344.mew
ARCH=$(flatpak --default-arch)
VERSION=$(sed -n 's:.*<release version="\([^"]*\)".*:\1:p' "$APP_ID.metainfo.xml" | head -n1)
BUNDLE="build-dir/Mew-${VERSION}-${ARCH}.flatpak"

# Build into a repo, then package it as a single installable .flatpak file.
flatpak-builder --user --force-clean --install-deps-from=flathub \
  --repo=repo build-dir "$APP_ID.yml"

flatpak build-bundle \
  --runtime-repo=https://dl.flathub.org/repo/flathub.flatpakrepo \
  repo "$BUNDLE" "$APP_ID" master
echo "Created $(pwd)/$BUNDLE"

# Optional: install and launch the freshly built bundle.
if [[ "${1:-}" == "--install" ]]; then
  flatpak install --user --reinstall -y "$BUNDLE"
  flatpak run "$APP_ID"
fi
