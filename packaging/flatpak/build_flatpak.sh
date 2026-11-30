#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"

flatpak-builder --user --install --force-clean --install-deps-from=flathub \
  build-dir io.github.moritz344.mew.yml
flatpak run io.github.moritz344.mew
