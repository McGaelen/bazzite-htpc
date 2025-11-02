#!/bin/bash

set -ouex pipefail

### Install packages

# Packages can be installed from any enabled yum repo on the image.
# RPMfusion repos are available by default in ublue main images
# List of rpmfusion packages can be found here:
# https://mirrors.rpmfusion.org/mirrorlist?path=free/fedora/updates/39/x86_64/repoview/index.html&protocol=https&redirect=1

# ========== cage compositor & firefox ==========
dnf5 -y install cage firefox
systemctl enable firefox
systemctl set-default graphical.target

# ========== keyd ==========
dnf5 -y copr enable alternateved/keyd
dnf5 -y install keyd
dnf5 -y copr disable alternateved/keyd
systemctl enable keyd

# ========== ydotool ==========
dnf5 -y install ydotool
systemctl enable ydotool

# ========== htpc-cec ==========
systemctl enable htpc-cec

# ========== htpc-homepage ==========
wget https://github.com/oven-sh/bun/releases/latest/download/bun-linux-x64.zip
unzip bun-linux-x64.zip
cp bun-linux-x64/bun /usr/bin
systemctl enable htpc-homepage
