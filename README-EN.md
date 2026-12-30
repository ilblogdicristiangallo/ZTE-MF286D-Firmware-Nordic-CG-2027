# Nordic CG14 for ZTE MF286D

[Italiano](README.md) | **English**

Nordic CG14 is a modified version of the web interface of the Nordic B14 firmware for the ZTE MF286D 4G router, developed by Cristian Gallo for [Il Blog di Cristian Gallo](https://www.ilblogdicristiangallo.com). Expected release: 2027.

The project is still being tested: the interface has been tried in a simulator, not yet on a real router.

## What's new

- Band lock from a drop-down menu: 7 single bands, 21 pairs, 20 three-band combinations, or automatic mode.
- Live view of the bands in use: primary band, aggregated bands, RSRP, RSRQ and SINR.
- Confirmation from the modem: the setting is read back before it is reported as successful.
- New home page, new icons, menu on the left and settings on the right.
- Revised Italian texts, with the new entries translated into the other languages too.

The firmware decides which bands the modem may use. Carrier aggregation always depends on the cell and the operator.

## Contents

This repository contains only the modifications developed by Cristian Gallo: styling, icons, translations and the band lock page. The ZTE firmware is not included.

Repository: <https://github.com/ilblogdicristiangallo/ZTE-MF286D-Firmware-Nordic-CG-2027>

## Warnings

This project is only for the ZTE MF286D running Nordic B14 and is not suitable for other models. Using modified firmware can make the router unusable and void its warranty. Use it at your own risk.

## License and rights

Copyright © 2026-2027 Il Blog di Cristian Gallo for the modifications, released under the [MIT](LICENSE) license.

Original firmware and interface: copyright © 1998-2024 ZTE Corporation. Unofficial project, not affiliated with ZTE. See [NOTICE](NOTICE.md) (in Italian) for details.
