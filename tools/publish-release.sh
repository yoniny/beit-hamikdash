#!/bin/sh
# tools/publish-release.sh — the two steps of every release that are not the store's (UPDATE_DOWNLOAD_210, 14.11.2026).
# The user: "בודאי מה חשבת לעצמך? זה נועד לעזור לאנשים שאין להם אוצריא ומשתמשים רק בקובץ הזה"; on the GitHub release: "בוודאי",
# "רק שיעודכן כל פעם מחדש, תכניס ל-MD" (unified/DEV_NOTES.md, "סדר הפרסום").
#
#   sh tools/publish-release.sh html    <version> <standalone.html> [<file.otzplugin>]
#       the branch "html" of yoniny/beit-rishon: ONE commit with beit-hamikdash.html and version.txt (version, size in bytes, SHA-256),
#       force-pushed - the update button of the single HTML file (unified/update-check.js) reads both from raw.githubusercontent.com.
#       Run it BEFORE main is pushed.
#       (and the same file under its versioned Hebrew name - one blob - for README.md's link)
#       OTZ_PUBLIC_485 (the user, 6.12.2026 05:08: "את קובץ האוצפלאגין אתה לא יכול לשים כגלוי?"): with the .otzplugin, the branch holds it
#       too, as בית-המקדש-<version>.otzplugin - README.md's second download link (a release, its natural place, is refused - below)
#       UPDATE_OTZ_486 (the user, 7.12.2026: the same update button inside Otzaria, downloading the .otzplugin): the same blob also as
#       beit-hamikdash.otzplugin (a fixed address - the one the manifest's network.allowlist names), and version.txt gets two more lines:
#       its size and its SHA-256 (the files given out until now read the first three lines only)
#   sh tools/publish-release.sh release <version> <standalone.html> <file.otzplugin> <notes.md>
#       NOTE (14.11.2026): from Claude's session GitHub refuses releases ("HTTP 403: Creating, editing, or deleting releases is not
#       permitted for this session type") - README.md links to the branch html instead; the step is kept for a session that may.
#       the GitHub release v<version>, marked "latest", with beit-hamikdash-<version>.html and beit-hamikdash-<version>.otzplugin (ASCII
#       names: GitHub mangles others; the version in the name - the user: "תוסיף לשם הHTML את שם הגרסה"). README.md, written anew at
#       every release, links to releases/download/v<version>/beit-hamikdash-<version>.html. Run it AFTER main is pushed (the tag is made
#       on main). Run again, it replaces the files and the notes.
set -e
REPO=yoniny/beit-hamikdash
# NEW_HOME_485 (6.12.2026): the repository moved to yoniny/beit-hamikdash. The single HTML files given out up to 4.8.5 read their update
# from yoniny/beit-rishon (unified/update-check.js of their day) - a small public repository of that name, with a README that points
# here; the branch html is pushed to both, so those files keep finding the new version
OLD=yoniny/beit-rishon
DIR="${REPO_DIR:-/home/claude/beit-rishon}"
TRAILER="${TRAILER:-Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01ERwCyyP8Kgwu66JMwL8EwW}"
cmd="$1"; VER="$2"; HTML="$3"
echo "$VER" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$' || { echo "bad version: $VER"; exit 1; }
[ -f "$HTML" ] || { echo "no file: $HTML"; exit 1; }
grep -q "$VER" "$HTML" || { echo "the file does not carry the version $VER"; exit 1; }
T=$(mktemp -d)
cp "$HTML" "$T/beit-hamikdash.html"
SIZE=$(stat -c %s "$T/beit-hamikdash.html")
SHA=$(sha256sum "$T/beit-hamikdash.html" | cut -d' ' -f1)
case "$cmd" in
  html)
    PKG="$4"
    if [ -n "$PKG" ]; then
      [ -f "$PKG" ] || { echo "no file: $PKG"; exit 1; }
      PV=$(python3 -I -c 'import sys, zipfile, json; print(json.loads(zipfile.ZipFile(sys.argv[1]).read("manifest.json"))["version"])' "$PKG")
      [ "$PV" = "$VER" ] || { echo "the .otzplugin is version $PV, not $VER"; exit 1; }
    fi
    if [ -n "$PKG" ]; then
      PSIZE=$(stat -c %s "$PKG"); PSHA=$(sha256sum "$PKG" | cut -d' ' -f1)
      printf '%s\n%s\n%s\n%s\n%s\n' "$VER" "$SIZE" "$SHA" "$PSIZE" "$PSHA" > "$T/version.txt"
    else
      printf '%s\n%s\n%s\n' "$VER" "$SIZE" "$SHA" > "$T/version.txt"
    fi
    cd "$DIR"
    H1=$(git hash-object -w "$T/beit-hamikdash.html")
    H2=$(git hash-object -w "$T/version.txt")
    # the same file under its versioned name too (one blob, two names), for README.md's download link (the user: "תוסיף לשם הHTML את שם
    # הגרסה"): GitHub's download button keeps the file's name
    NAME="בית המקדש - לצפייה בלי אוצריא - גרסה $VER.html"
    ROWS=$(printf '100644 blob %s\tbeit-hamikdash.html\n100644 blob %s\tversion.txt\n100644 blob %s\t%s' "$H1" "$H2" "$H1" "$NAME")
    if [ -n "$PKG" ]; then
      H3=$(git hash-object -w "$PKG")
      ROWS=$(printf '%s\n100644 blob %s\t%s\n100644 blob %s\tbeit-hamikdash.otzplugin' "$ROWS" "$H3" "בית-המקדש-$VER.otzplugin" "$H3")
    fi
    TREE=$(printf '%s\n' "$ROWS" | git mktree)
    C=$(git commit-tree "$TREE" -m "html $VER — הקובץ לצפייה בלי אוצריא, לכפתור ״בדיקת עדכונים״" -m "$TRAILER")
    for R in "$REPO" "$OLD"; do git push -f "https://github.com/$R" "$C:refs/heads/html"; done
    # הבדיקה: מה שהכפתור יקרא. raw.githubusercontent.com מתעדכן באיחור (עד חמש דקות; ב־7.0.1 הבדיקה הודיעה על שגיאה אף שהדחיפה הצליחה) - לכן בודקים שוב ושוב עד חמש דקות
    for R in "$REPO" "$OLD"; do
      OKR=""; END=$(( $(date +%s) + 330 ))
      while :; do
        GOT=$(curl -sS "https://raw.githubusercontent.com/$R/html/version.txt?t=$(date +%s)" | head -1 || true)
        if [ "$GOT" = "$VER" ]; then
          curl -sS -o "$T/back.html" "https://raw.githubusercontent.com/$R/html/beit-hamikdash.html?t=$(date +%s)" || true
          if [ "$(sha256sum "$T/back.html" 2>/dev/null | cut -d' ' -f1)" = "$SHA" ]; then
            if [ -z "$PKG" ]; then OKR=1
            else
              curl -sS -o "$T/back.otzplugin" "https://raw.githubusercontent.com/$R/html/beit-hamikdash.otzplugin?t=$(date +%s)" || true
              [ "$(sha256sum "$T/back.otzplugin" 2>/dev/null | cut -d' ' -f1)" = "$PSHA" ] && OKR=1
            fi
          fi
        fi
        [ -n "$OKR" ] && { echo "$R: הקובץ באתר עדכני"; break; }
        [ "$(date +%s)" -ge "$END" ] && { echo "$R: אחרי חמש דקות עדיין לא עדכני (version.txt: $GOT). הדחיפה עצמה הצליחה; לבדוק שוב בעוד כמה דקות"; exit 1; }
        echo "$R: עוד לא עדכני, בודק שוב בעוד חצי דקה"; sleep 30
      done
    done
    echo "html: $VER ($SIZE bytes, $SHA) - OK"
    ;;
  release)
    PKG="$4"; NOTES="$5"
    [ -f "$PKG" ] && [ -f "$NOTES" ] || { echo "usage: release <version> <html> <otzplugin> <notes.md>"; exit 1; }
    cp "$PKG" "$T/beit-hamikdash-$VER.otzplugin"
    cp "$T/beit-hamikdash.html" "$T/beit-hamikdash-$VER.html"
    cd "$DIR"
    if gh release view "v$VER" --repo "$REPO" >/dev/null 2>&1; then
      gh release upload "v$VER" --repo "$REPO" --clobber "$T/beit-hamikdash-$VER.html" "$T/beit-hamikdash-$VER.otzplugin"
      gh release edit "v$VER" --repo "$REPO" --title "בית המקדש $VER" --notes-file "$NOTES" --latest
    else
      gh release create "v$VER" --repo "$REPO" --target main --title "בית המקדש $VER" --notes-file "$NOTES" --latest \
        "$T/beit-hamikdash-$VER.html" "$T/beit-hamikdash-$VER.otzplugin"
    fi
    L=$(gh api "repos/$REPO/releases/latest" --jq .tag_name)
    [ "$L" = "v$VER" ] || { echo "latest release is $L"; exit 1; }
    N=$(gh api "repos/$REPO/releases/latest" --jq "[.assets[] | select(.name==\"beit-hamikdash-$VER.html\") | .size] | .[0]")
    [ "$N" = "$SIZE" ] || { echo "the release's file: $N bytes, expected $SIZE"; exit 1; }
    echo "release: v$VER latest, beit-hamikdash-$VER.html $SIZE bytes - OK"
    ;;
  *) echo "usage: publish-release.sh html|release ..."; exit 1 ;;
esac
rm -rf "$T"
