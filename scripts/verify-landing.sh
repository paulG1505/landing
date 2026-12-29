#!/usr/bin/env bash
# Executable checks over the static build (frontend/out); each block is one requirement.
set -uo pipefail
OUT="${1:-frontend/out}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
fail=0; pass=0

ok()      { printf '  \033[32mPASS\033[0m  %s\n' "$1"; pass=$((pass+1)); }
bad()     { printf '  \033[31mFAIL\033[0m  %s\n' "$1"; fail=$((fail+1)); }
heading() { printf '\n\033[1m%s\033[0m\n' "$1"; }

# absent <pattern> <description>: fails if the pattern appears anywhere in the build
absent() {
  local n; n=$(grep -roF "$1" "$OUT" --include='*.html' --include='*.js' --include='*.txt' 2>/dev/null | wc -l | tr -d ' ')
  [ "$n" -eq 0 ] && ok "$2" || bad "$2 (found $n times)"
}
# present <pattern> <description>: appears in any build artifact
present() {
  grep -rqF "$1" "$OUT" --include='*.html' --include='*.js' --include='*.txt' 2>/dev/null \
    && ok "$2" || bad "$2 (not found)"
}
# in_html <pattern> <description>: only the served HTML counts; data living in a JS chunk is not rendered
in_html() {
  grep -qF "$1" "$OUT/index.html" 2>/dev/null \
    && ok "$2" || bad "$2 (not in the served HTML)"
}
# absent_in_html <pattern> <description>: may exist in the bundle but must not be pre-rendered
absent_in_html() {
  local n; n=$(grep -oF "$1" "$OUT/index.html" 2>/dev/null | wc -l | tr -d ' ')
  [ "$n" -eq 0 ] && ok "$2" || bad "$2 (found $n times in index.html)"
}
file_exists() { [ -f "$OUT/$1" ] && ok "$2" || bad "$2 (missing $1)"; }
fact() { node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON "$ROOT/scripts/e2e/build-facts.mjs" "$1" "$OUT"; }
# none <fact> <description>: the helper prints nothing when all is well
none() {
  local found
  if found=$(fact "$1") && [ -z "$found" ]; then ok "$2"; else bad "$2 ($(printf '%s' "$found" | head -3 | tr '\n' ';'))"; fi
}

[ -d "$OUT" ] || { echo "$OUT does not exist: run 'npm run build' in frontend/ first"; exit 2; }

heading "Requirement: correct contact data"
absent "995090170"          "old number 995090170 is gone"
absent "+593 99 509 0170"   "old formatted number is gone"
present "593963261688"      "official number 593963261688 is present"

heading "Requirement: only defensible claims"
# Figures are searched as they appeared in the copy ("99.2% de precisión"), so a class like w-[85%] is not a false positive.
for c in "99.2%" "85% " "40% " "30% " "95% "; do absent "$c" "invented figure '$c' removed"; done
absent "SOC 2"          "SOC 2 badge removed"
absent "GDPR"           "GDPR badge removed"
absent "Empresa líder"  "superlative 'Empresa líder' removed"

heading "Requirement: English served, the browser decides"
in_html 'lang="en"' "the served HTML declares English"
absent_in_html "Creamos productos" "pre-rendered HTML is not in Spanish"
present "Creamos productos con IA" "Spanish copy ships in the bundle"
none head-script "the head script works as built (language and layout)"

heading "Requirement: Ecuadorian geographic identity"
absent  "MX"        "no MX occurrence (addressCountry or es_MX)"
present "es_EC"     "es_EC declared as the alternate locale"
present "Quito"     "locality Quito declared"
absent  "México"    "no reference to Mexico"

heading "Requirement: corporate email visible"
in_html 'href="mailto:contacto@aiworks.lat"' "corporate email rendered in the HTML"
in_html '"@type":"Organization"' "organization data for search engines"
in_html '"@type":"Service"' "service data for search engines"
in_html '"price":"169"' "the setup price is in the service data"

heading "Requirement: no form without a destination"
absent "Formulario de contacto" "dead form copy removed"
absent "Contact form"           "dead English form copy removed"

heading "Requirement: horizontal layout integrity"
absent "translate-x-10" "no block ships a horizontal translation"
grep -rq "overflow-x" "$OUT"/_next/static/chunks/*.css 2>/dev/null \
  && ok "an overflow-x safety rule exists" \
  || bad "no overflow-x rule in the compiled CSS"

heading "Requirement: brand name spelling"
absent "AIWorks" "variant AIWorks removed"
absent "AIWORKS" "variant AIWORKS removed"

heading "Requirement: share preview"
file_exists "og-image.png"  "og-image.png exists"
file_exists "icon-192.png"  "icon-192.png exists"
file_exists "icon-512.png"  "icon-512.png exists"

heading "Requirement: public pricing"
present "USD 169" "founder setup price USD 169 is present"
in_html 'id="precios"' "pricing section is rendered in the HTML"
in_html "Quoted for your process" "custom system row is rendered without a figure"
absent "USD 149" "old offer USD 149 is gone"
absent "USD 300" "old offer USD 300 is gone"
absent "USD 45"  "old offer USD 45 is gone"
# Leading space: a bare "2.500" also matches SVG path data such as "-2.5004".
absent " 2.500"  "no 2.500 figure"
absent " 4.000"  "no 4.000 figure"
absent "150-200" "no 150-200 range"
absent "10.000"  "no 10.000 figure"

heading "Requirement: footer without RUC (decision 9)"
absent_in_html "1727406223001" "the home does not show the RUC"
grep -qF "1727406223001" "$OUT/privacidad.html" 2>/dev/null \
  && ok "the RUC stays in /privacidad" || bad "the RUC stays in /privacidad (not found)"

heading "Requirement: no theme switcher (decision 4)"
absent "aiworks-tema" "no stored theme preference"

heading "Requirement: first screen in the served HTML"
none headline "the headline is served"
none lede "the description of what is sold is served"
in_html 'href="#idea"' "the button to tell an idea is served"

heading "Requirement: readable without JavaScript"
none products "the four products are served, with the examples labelled"

heading "Requirement: nothing left of earlier versions"
for old in aiworks-amanecer light-canvas day-clock "Su negocio cierra"; do absent "$old" "no trace of '$old'"; done
absent "framerAppearId" "the motion library is not in the build"
absent "motionComponentSymbol" "no motion component is in the build"

heading "Requirement: FAQPage only on /preguntas"
grep -qF '"FAQPage"' "$OUT/preguntas.html" 2>/dev/null \
  && ok "/preguntas declares FAQPage" || bad "/preguntas declares FAQPage (not found)"
absent_in_html "FAQPage" "the home does not declare FAQPage"

heading "Requirement: client portal entry"
for region in header footer; do
  perl -0ne "print \$& while m{<$region\\b.*?</$region>}sg" "$OUT/index.html" 2>/dev/null \
    | grep -qF 'href="https://portal.aiworks.lat"' \
    && ok "the home $region links to the portal" || bad "the home $region links to the portal (not found)"
done
grep -qF 'content="0;url=https://portal.aiworks.lat"' "$OUT/consola.html" 2>/dev/null \
  && ok "/consola redirects to the portal" || bad "/consola redirects to the portal (not found)"
for tag in main h1; do
  grep -qE "<$tag[ >]" "$OUT/consola.html" 2>/dev/null \
    && ok "/consola has a <$tag>" || bad "/consola has a <$tag> (not found)"
done
absent "X-Consola" "the old console no longer ships"

heading "Bundle weight"
families=$(fact fonts)
if [ -n "$families" ] && [ "$(printf '%s\n' "$families" | wc -l | tr -d ' ')" -eq 1 ]; then
  ok "one font family is preloaded ($families)"
else
  bad "one font family is preloaded (got: $(printf '%s' "$families" | tr '\n' ';'))"
fi
bytes=$(fact first-load)
weight="home first-load JS: $(awk -v b="${bytes:-0}" 'BEGIN { printf "%.1f", b / 1024 }') KB gzip, limit 215"
if [ "${bytes:-0}" -gt 0 ] && [ "$bytes" -lt $((215 * 1024)) ]; then ok "$weight"; else bad "$weight"; fi
if [ -f "$OUT/videos/landing.mp4" ]; then
  bad "the 60 MB video is still in the build"
else
  ok "the 60 MB video is not in the build"
fi

printf '\n\033[1mResult: %d pass, %d fail\033[0m\n' "$pass" "$fail"
[ "$fail" -eq 0 ]
