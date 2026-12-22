#!/bin/zsh
# In this workspace a normal build is also the release procedure.
set -euo pipefail
cd "${0:A:h}"
release=0
if [[ "$PWD" == */work/Tenet && -d ../../outputs ]]; then
  release=1
  dest="${PWD:h:h}/outputs/Tenet.app"
  archives="${PWD:h}/.archives.noindex"
else
  dest="$PWD/Tenet.app"
  archives="$PWD/.archives.noindex"
fi
# The explicit destination is for an isolated, unregistered test installation.
if (( $# )); then
  [[ $# == 1 && "$1" == /*.noindex/*/Tenet.app ]] || { print -u2 'Test builds require a private .noindex directory'; exit 2; }
  dest="$1"
  archives="${dest:h}/.archives.noindex"
  release=0
fi
mkdir -p "$archives"
lock="$archives/.install-lock"
mkdir "$lock" || { print -u2 "Another install may be active. Check $lock"; exit 1; }
scratch=''
stage=''
unregistered=0
registry=/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister
cleanup() {
  set +e
  if (( unregistered )) && [[ -d "$dest" ]]; then "$registry" -f "$dest"; fi
  if [[ -f "$scratch/reopen" && -d "$dest" ]]; then open "$dest"; fi
  # Only discard our private staging directories. A swapped-out build has
  # already been independently archived and compared byte for byte.
  if [[ -n "$stage" && "$stage" == "$archives"/.stage.* ]]; then /bin/rm -rf -- "$stage"; fi
  if [[ -n "$scratch" && "$scratch" == */tenet-build.* ]]; then /bin/rm -rf -- "$scratch"; fi
  rmdir "$lock"
}
trap cleanup EXIT
scratch=$(mktemp -d "${TMPDIR:-/tmp}/tenet-build.XXXXXXXX")
stage=$(mktemp -d "$archives/.stage.XXXXXXXX")
mkdir -m 700 "$scratch/.build.noindex"
out="$scratch/.build.noindex/Tenet.app"
# Only ship these application resources. Never copy a live app, a profile,
# the source directory, or the contents of the outputs folder into the ZIP.
resources=(index.html app.js sections.js keyboard.js map.js cloud.js reading.js collection.js Reading.plist reading.css workspace.js workspace.css mapMoves.js library.css changes.js explore.js explore.css guide.js guide.css diary.js diary.css editor.css mock.js style.css art.js Tenet.icns)
build_bundle() {
  local bundle="$1" edition="$2"
  local -a flags=()
  mkdir -p "$bundle/Contents/"{MacOS,Resources}
  cp Info.plist "$bundle/Contents/"
  if [[ "$edition" == shared ]]; then
    flags=(-arch arm64 -arch x86_64 -DTENET_SHARED=1)
    plutil -replace CFBundleIdentifier -string local.tenet.shared "$bundle/Contents/Info.plist"
  fi
  clang "${flags[@]}" -mmacosx-version-min=12.0 -O2 -fobjc-arc -framework Cocoa -framework WebKit -framework Security main.m -o "$bundle/Contents/MacOS/Tenet"
  cp "${resources[@]}" "$bundle/Contents/Resources/"
  codesign --force --sign - "$bundle"
  codesign --verify --deep --strict "$bundle"
}
build_bundle "$out" personal
clang -mmacosx-version-min=12.0 -O2 -fobjc-arc -framework Cocoa Install.m -o "$scratch/install"
ditto "$out" "$stage/Tenet.app"
codesign --verify --deep "$stage/Tenet.app"
src="${dest:h}/Tenet-Source.zip"
share="${dest:h}/Tenet-Mac.zip"
if (( release )); then
  package="$scratch/.build.noindex/Tenet for Mac"
  build_bundle "$package/Tenet.app" shared
  cp "Start Here.txt" "$package/"
  (cd "${package:h}" && /usr/bin/zip -Xqr "$stage/Tenet-Mac.zip" "${package:t}")
  check="$scratch/.build.noindex/check"
  unzip -q "$stage/Tenet-Mac.zip" -d "$check"
  checked="$check/${package:t}/Tenet.app"
  diff -qr "$package" "${checked:h}"
  codesign --verify --deep --strict --all-architectures "$checked"
  lipo "$checked/Contents/MacOS/Tenet" -verify_arch arm64 x86_64
  [[ -x "$checked/Contents/MacOS/Tenet" && "$(plutil -extract CFBundleIdentifier raw "$checked/Contents/Info.plist")" == local.tenet.shared ]]
  (cd .. && zip -q -r "$stage/Tenet-Source.zip" Tenet -x '*/.DS_Store')
  unzip -tq "$stage/Tenet-Source.zip"
fi
if [[ -e "$dest" || -L "$dest" ]]; then
  [[ -d "$dest" && ! -L "$dest" && "$(plutil -extract CFBundleIdentifier raw "$dest/Contents/Info.plist")" == local.tenet.lessonbook ]] || { print -u2 'Destination is not a Tenet installation.'; exit 1; }
  version=$(plutil -extract CFBundleShortVersionString raw "$dest/Contents/Info.plist")
  [[ "$version" != *[^0-9.]* && -n "$version" ]] || exit 1
  files=(Tenet.app)
  if (( release )) && [[ -f "$src" ]]; then files+=(Tenet-Source.zip); fi
  if (( release )) && [[ -f "$share" ]]; then files+=(Tenet-Mac.zip); fi
  (cd "${dest:h}" && zip -q -r -y "$stage/backup.zip" "${files[@]}")
  unzip -tq "$stage/backup.zip"
  unzip -q "$stage/backup.zip" -d "$stage/restore"
  diff -qr "$dest" "$stage/restore/Tenet.app"
  for item in "${files[@]}"; do
    if [[ "$item" == *.zip ]]; then cmp "${dest:h}/$item" "$stage/restore/$item"; fi
  done
  archive="$archives/v$version-$(date +%Y%m%d-%H%M%S)-${stage:t:e}.zip"
  mv -n "$stage/backup.zip" "$archive"
  [[ ! -e "$stage/backup.zip" && -f "$archive" ]]
  print "Verified previous release at $archive"
  if [[ "$dest" != *.noindex/* ]]; then
    "$scratch/install" quit "$dest" "$scratch/reopen"
    unregistered=1
    "$registry" -u "$dest"
  fi
  "$scratch/install" swap "$dest" "$stage/Tenet.app"
  if ! codesign --verify --deep "$dest"; then
    "$scratch/install" swap "$dest" "$stage/Tenet.app"
    exit 1
  fi
else
  mv "$stage/Tenet.app" "$dest"
  if [[ "$dest" != *.noindex/* ]]; then unregistered=1; fi
fi
if (( release )); then
  mv "$stage/Tenet-Source.zip" "$src"
  mv "$stage/Tenet-Mac.zip" "$share"
  print "Prepared $share"
fi
print "Installed $dest"
