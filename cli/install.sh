#!/bin/sh
set -eu

repo="https://github.com/jorispdejong/rusu"
dir="${RUSU_INSTALL_DIR:-$HOME/.rusu/bin}"

fail() {
    echo "rusu install: $1" >&2
    exit 1
}

case "$(uname -s)" in
    Linux) os=linux ;;
    Darwin) os=darwin ;;
    MINGW* | MSYS* | CYGWIN*) os=windows ;;
    *) fail "no binary for the system $(uname -s)" ;;
esac

case "$(uname -m)" in
    x86_64 | amd64) arch=amd64 ;;
    arm64 | aarch64) arch=arm64 ;;
    *) fail "no binary for the chip $(uname -m)" ;;
esac

binary=rusu
if [ "$os" = windows ]; then
    binary=rusu.exe
fi

archive="rusu_${os}_${arch}.tar.gz"
if [ $# -gt 0 ]; then
    base="$repo/releases/download/v${1#v}"
else
    base="$repo/releases/latest/download"
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

curl --fail --silent --show-error --location --output "$work/$archive" "$base/$archive" || fail "could not download $base/$archive"
curl --fail --silent --show-error --location --output "$work/checksums.txt" "$base/checksums.txt" || fail "could not download $base/checksums.txt"

expected="$(awk -v name="$archive" '$2 == name { print $1 }' "$work/checksums.txt")"
[ -n "$expected" ] || fail "checksums.txt does not list $archive"

if command -v sha256sum >/dev/null 2>&1; then
    actual="$(sha256sum "$work/$archive" | awk '{ print $1 }')"
elif command -v shasum >/dev/null 2>&1; then
    actual="$(shasum -a 256 "$work/$archive" | awk '{ print $1 }')"
else
    fail "neither sha256sum nor shasum is on this machine, so the download cannot be verified"
fi
actual="${actual#\\}"
[ "$actual" = "$expected" ] || fail "$archive has the checksum $actual, and checksums.txt lists $expected"

(cd "$work" && tar -xzf "$archive")
[ -f "$work/$binary" ] || fail "$archive holds no $binary"

mkdir -p "$dir"
mv "$work/$binary" "$dir/$binary"
chmod +x "$dir/$binary"

echo "installed $("$dir/$binary" --version) in $dir"
case ":$PATH:" in
    *":$dir:"*) ;;
    *) echo "add $dir to the PATH of your shell to run it as rusu" ;;
esac
