#!/usr/bin/env python3
"""Postavlja najnoviju verziju sajta Aerokluba Sombor u radovi/aeroklub/ umesto stare.

    python3 alati/aeroklub.py <folder sa sajtom kluba>

Stara verzija se briše cela. Izvorni sajt se ne menja; razlike ovde su samo:
  - adrese za deljenje linka vode na ovu stranu,
  - učitava se js/klub-jezik.js, da sajt prati jezik izabran na početnoj,
  - u meniju zaglavlja stoji i veza ka zaštiti podataka (prozor i prevodi su već na sajtu kluba),
  - uputstvo za održavanje se ne objavljuje.
Posle toga, ako je promenjen vrh sajta, treba osvežiti i sličice img/aeroklub.webp i img/<jezik>/aeroklub.webp.
"""
import pathlib, shutil, sys

ADRESA = "https://milan-i-arci.github.io/radovi/aeroklub/"
STARA = "https://www.aeroklubsombor.com/"
koren = pathlib.Path(__file__).resolve().parent.parent
cilj = koren / "radovi" / "aeroklub"


def zameni(tekst, staro, novo):
    if tekst.count(staro) != 1:
        sys.exit(f"Očekivano jedno mesto u index.html, nađeno {tekst.count(staro)}: {staro}")
    return tekst.replace(staro, novo)


if len(sys.argv) != 2:
    sys.exit(__doc__)
izvor = pathlib.Path(sys.argv[1])
html = (izvor / "index.html").read_text(encoding="utf-8")
for ime, putanja in (("og:url", ""), ("og:image", "assets/img/og-slika.jpg")):
    html = zameni(html, f'<meta property="{ime}" content="{STARA}{putanja}">',
                  f'<meta property="{ime}" content="{ADRESA}{putanja}">')
glavni = '<script src="assets/js/main.js"></script>'
html = zameni(html, glavni, '<script src="../../js/klub-jezik.js"></script>\n' + glavni)
kraj = 'data-i="ctaJoin">Postani član</a>\n  </nav>'
veza = '<a class="menu-priv" href="#priv" data-priv data-i="privT">Zaštita podataka</a>'
if "data-priv" not in html.split("</nav>")[0]:
    html = zameni(html, kraj, kraj.replace("\n  </nav>", "\n    " + veza + "\n  </nav>"))

if cilj.exists():
    shutil.rmtree(cilj)
shutil.copytree(izvor, cilj, copy_function=shutil.copyfile,
                ignore=shutil.ignore_patterns("UPUTSTVO.md", ".*"))
(cilj / "index.html").write_text(html, encoding="utf-8")
print("Postavljeno:", cilj.relative_to(koren))
