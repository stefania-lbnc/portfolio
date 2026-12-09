# Presentazioni ai clienti

Pagine da mandare ai clienti: brand guide, stato del progetto, download e feedback.
Non sono collegate dal portfolio e hanno `noindex`, quindi ci arriva solo chi ha il link.
Il link non è protetto da password: chi lo riceve può inoltrarlo.

## Indirizzi

- Blindex: https://stefania-lbnc.github.io/portfolio/presentazioni/blindex/

## Nuovo cliente

1. Copia la cartella `_modello` in `presentazioni/nome-cliente/` (minuscole, trattini, niente spazi).
2. Metti le immagini del cliente in `assets/nome-cliente/`.
3. Nel file `index.html` cerca `DA COMPLETARE` e `CLIENTE` e sostituisci.
4. In fondo alla pagina, in `window.PRESENTAZIONE`, aggiorna la timeline:
   ogni fase è `done`, `current` o `upcoming`. Per far avanzare il progetto cambi solo questi valori.
5. Pubblica e manda al cliente `https://stefania-lbnc.github.io/portfolio/presentazioni/nome-cliente/`.

La cartella `_modello` non viene pubblicata: GitHub Pages ignora le cartelle che iniziano con `_`.

## File condivisi

- `presentazione.css`: aspetto di tutte le presentazioni. Ogni pagina imposta solo `--accent`, `--display-font` e `--body-font`.
- `presentazione.js`: menu, timeline, varianti del logo, copia dei colori, download del file `.css` della palette e del `.txt` dei font, stampa in PDF, email di feedback.
