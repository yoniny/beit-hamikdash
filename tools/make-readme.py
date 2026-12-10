# tools/make-readme.py — README.md of yoniny/beit-hamikdash (until 6.12.2026 yoniny/beit-rishon - NEW_HOME_485), written anew at every release (UPDATE_DOWNLOAD_210, 14.11.2026; the user:
# "רק שיעודכן כל פעם מחדש, תכניס ל-MD"). The plugin's page in the store and the link in the single HTML file lead to the repository,
# and its first screen is this file: what the plugin is, where to get it with Otzaria and without it, and what is new.
#
#   python3 -I tools/make-readme.py <version> <ver. of בית ראשון> <ver. of בית שני> <date d.m.yyyy> <news.md> <out README.md>
#
# news.md: the lines of "מה חדש" of this release (markdown, written for a reader who did not follow the work).
import sys

ver, v1, v2, date, news_p, out = sys.argv[1:7]
news = open(news_p, encoding="utf-8").read().strip()
# README_BIG_502 (the scan of 10.12.2026, 12): "@גדול " - the plugin's own mark of a line in large letters - is a quote block on GitHub
news = "\n".join(("> " + l[len("@גדול "):]) if l.startswith("@גדול ") else l for l in news.split("\n"))
from urllib.parse import quote
NAME = f"בית המקדש - לצפייה בלי אוצריא - גרסה {ver}.html"   # the version in the name (the user: "תוסיף לשם הHTML את שם הגרסה")
# the file's page on the branch html (tools/publish-release.sh html): GitHub's "Download raw file" button saves it by its own name.
# (releases are refused from Claude's session - HTTP 403 - and "Releases" beside the page still shows an old file of 4.11.2026)
DL = "https://github.com/yoniny/beit-hamikdash/blob/html/" + quote(NAME)
# OTZ_PUBLIC_485 (the user, 6.12.2026: "את קובץ האוצפלאגין אתה לא יכול לשים כגלוי?"): the plugin's own file, on the same branch
PKG = f"בית-המקדש-{ver}.otzplugin"
DL2 = "https://github.com/yoniny/beit-hamikdash/blob/html/" + quote(PKG)
text = f"""<div dir="rtl">

# בית המקדש — מודל תלת־ממדי

מודל תלת־ממדי של שני בתי המקדש: בית ראשון כפירוש רש״י, ובית שני לפי מסכת מידות והרמב״ם.
סיור, שיטות ומחלוקות, מצגות, ומקורות שנפתחים באוצריא.

**הגרסה הנוכחית: {ver}** (בית ראשון {v1}, בית שני {v2}). עודכן ב־{date}.

## באוצריא

התוסף נמצא בחנות התוספים של אוצריא, בשם ״בית המקדש״.
ההתקנה והעדכונים — דרך החנות.

### [⬇ קובץ התוסף לאוצריא — גרסה {ver}]({DL2})

- הקובץ עצמו (‎.otzplugin), למי שצריך אותו. בדף שנפתח לוחצים על כפתור ההורדה (״Download raw file״).
- שם הקובץ: ״{PKG}״.

## בלי אוצריא — קובץ אחד לצפייה

### [⬇ הורדת הקובץ — גרסה {ver}]({DL})

- בדף שנפתח לוחצים על כפתור ההורדה (״Download raw file״), בצד ימין למעלה.
- זה קובץ אחד. פותחים אותו בדפדפן: כרום, אדג׳ או פיירפוקס. אין צורך בהתקנה.
- שם הקובץ: ״{NAME}״.
- בתוך הקובץ, במסך הבחירה (המסך הראשון, שבו בוחרים בית), בסרגל העליון, יש כפתור ״בדיקת עדכונים״. הוא בודק אם יצאה גרסה חדשה, ומוריד ושומר אותה.

## מה חדש בגרסה {ver}

{news}

## רישיון

כל הזכויות שמורות. אין לשנות את התוסף. הפרטים המלאים — ב[רישיון](LICENSE.md).

## קרדיט

יוני מאיר ויוסי כהן (Yossi Cohen), shalomke.

## למפתחים

- `unified-plugin/` — התיקייה שהחנות מפרסמת ממנה (`.github/workflows/release.yml`).
- `src/` — קוד המקור של בית ראשון; `sheni/src/` — של בית שני; `shared/` — הקוד ששני הבתים משתפים (הממשק, three.js, ערכות הדמויות); `tools/` — כלי הבנייה; `unified/` — המעטפת שמאחדת את שני הבתים.
- בענף `html` — הקובץ לצפייה בלי אוצריא בגרסה האחרונה, ו־`version.txt`. משם קורא כפתור ״בדיקת עדכונים״.

</div>
"""
open(out, "w", encoding="utf-8").write(text)
print("README.md:", ver, len(text), "chars")
