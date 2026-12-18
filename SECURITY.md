# Security / Sicurezza

This is public beta software. Do not use it as the sole mechanism for alarms, access, heating or essential device control. Keep native Home Assistant controls available.

Report non-sensitive bugs as GitHub issues. For a security issue use GitHub private vulnerability reporting if enabled; otherwise ask the maintainer for a private channel without posting exploit details or credentials.

Software in beta pubblica: non usarlo come unico sistema per allarmi, accessi, riscaldamento o dispositivi essenziali. Segnala bug non sensibili nelle issue. Per problemi di sicurezza usa le segnalazioni private di GitHub se disponibili; altrimenti chiedi un canale privato senza inserire dettagli sensibili.

## Alarm and door release / Allarme e apertura

Alarm PIN/disarm stays in the native Home Assistant panel. AR Glass asks for confirmation before arming without a PIN and before sending a door-release button command. These are not additional authentication mechanisms. Test cancellation before a supervised real action. Never share credentials or stream URLs. See [intercom configuration](docs/INTERCOM.md).

PIN e disarmo restano nel pannello nativo Home Assistant. AR Glass richiede conferma per l'attivazione senza PIN e l'apertura tramite pulsante; non si tratta di autenticazione aggiuntiva. Verifica prima l’annullamento, poi esegui eventuali prove reali in condizioni controllate. Non condividere credenziali o URL degli stream. [Guida citofono](docs/INTERCOM.md).
