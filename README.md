# Nordic CG14 per ZTE MF286D

**Italiano** | [English](README.en.md)

Nordic CG14 è una versione modificata dell'interfaccia web del firmware Nordic B14 per il router 4G ZTE MF286D, sviluppata da Cristian Gallo per [Il Blog di Cristian Gallo](https://www.ilblogdicristiangallo.com). Uscita prevista: 2027.

Il progetto è in fase di test: l'interfaccia è stata provata in un simulatore, non ancora su un router vero.

## Novità

- Blocco bande da menu a tendina: 7 bande singole, 21 coppie, 20 terne o modalità automatica.
- Bande in uso dal vivo: banda principale, bande aggregate, RSRP, RSRQ e SINR.
- Conferma dal modem: l'impostazione viene riletta prima di essere data per riuscita.
- Nuova pagina iniziale, nuove icone, menu a sinistra e impostazioni a destra.
- Testi italiani rivisti e nuove voci tradotte anche nelle altre lingue.

Il firmware decide quali bande il modem può usare. L'aggregazione dipende sempre dalla cella e dall'operatore.

## Contenuto

Questo repository contiene solo le modifiche sviluppate da Cristian Gallo: stile, icone, traduzioni e pagina del blocco bande. Il firmware ZTE non è incluso.

Repository: <https://github.com/ilblogdicristiangallo/ZTE-MF286D-Firmware-Nordic-CG-2027>

## Avvertenze

Il progetto riguarda solo lo ZTE MF286D con base Nordic B14 e non è adatto ad altri modelli. Usare un firmware modificato può rendere il router inutilizzabile e far decadere la garanzia. L'uso è a proprio rischio.

## Licenza e diritti

Copyright © 2026-2027 Il Blog di Cristian Gallo per le modifiche, distribuite con licenza [MIT](LICENSE).

Firmware e interfaccia originali: copyright © 1998-2024 ZTE Corporation. Progetto non ufficiale, non affiliato a ZTE. Dettagli in [NOTICE](NOTICE.md).
