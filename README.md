# Tekoäly ADHD-arjen apuna

Luonnos. Promptit toimivat, mutta lähteiden tarkistus on kesken ja tekstit voivat vielä muuttua.

Sivu: https://akonan.github.io/adhd-kit/

Viisi promptia, joilla tekoäly auttaa valitsemaan tehtävän, pääsemään alkuun ja palaamaan raiteille. Ne on tehty niin, että ne toimivat puhelimella ChatGPT:ssä tai Claudessa ilman asennuksia: kopioi, liitä, lähetä.

## Promptit

| Prompti | Kun |
| --- | --- |
| [Energiatarkistus](prompts/fi/energia.md) | Lista on pitkä etkä tiedä, mihin tarttuisit. |
| [Lentävä lähtö](prompts/fi/lentava-lahto.md) | Tehtävä on kirjattu liian epämääräisesti, eikä se ala. |
| [Jumissa](prompts/fi/jumissa.md) | Tiedät mitä pitäisi tehdä, mutta et saa aloitettua. |
| [Reset](prompts/fi/reset.md) | Päivä tai viikko meni ohi suunnitelmasta. |
| [Selkeä vastaus](prompts/fi/selkea-vastaus.md) | Tekoälyn vastaukset ovat liian pitkiä. |

## Mitä nämä ovat ja mitä eivät

Nämä eivät ole hoitoa eivätkä korvaa lääkäriä, terapiaa tai lääkitystä. Osa nojaa taitoihin, joita opetetaan aikuisten ADHD:lle tutkituissa terapiaohjelmissa. Osa on omia kokeiluja. Yhtäkään ei ole tutkittu tekoälyn kautta käytettynä.

Jos olo on toivoton, soita MIELI Kriisipuhelimeen 09 2525 0111. Se päivystää ympäri vuorokauden. Hätätilanteessa numero on 112.

## Rakenne

- `prompts/fi/` – promptit. Nämä ovat ainoa paikka, jossa promptin teksti on.
- `site/kortit.json` – sivun kortit: otsikko, käyttötilanne ja se, mihin prompti perustuu.
- `site/template.html` – sivun pohja.
- `docs/index.html` – valmis sivu GitHub Pagesia varten. Tehdään komennolla, ei käsin.

Kun muutat promptia tai korttia, rakenna sivu uudestaan:

```sh
node scripts/build-page.mjs
node scripts/build-page.mjs --check   # kertoo, jos sivu on vanhentunut
```
