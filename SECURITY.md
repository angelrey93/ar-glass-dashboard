# Security / Sicurezza

This is public beta software. Do not use it as the sole mechanism for alarms, access, heating or essential device control. Keep native Home Assistant controls available.

Report non-sensitive bugs as GitHub issues. For a security issue use GitHub private vulnerability reporting if enabled; otherwise ask the maintainer for a private channel without posting exploit details or credentials.

Software in beta pubblica: non usarlo come unico sistema per allarmi, accessi, riscaldamento o dispositivi essenziali. Segnala bug non sensibili nelle issue. Per problemi di sicurezza usa le segnalazioni private di GitHub se disponibili; altrimenti chiedi un canale privato senza inserire dettagli sensibili.

## Alarm and door release / Allarme e apertura

Alarm PIN/disarm stays in the native Home Assistant panel. AR Glass asks for confirmation before arming without a PIN and before sending a door-release button command. These are not additional authentication mechanisms. Test cancellation before a supervised real action. Never share credentials or stream URLs. See [intercom configuration](docs/INTERCOM.md).

PIN e disarmo restano nel pannello nativo Home Assistant. AR Glass richiede conferma per l'attivazione senza PIN e l'apertura tramite pulsante; non si tratta di autenticazione aggiuntiva. Verifica prima l’annullamento, poi esegui eventuali prove reali in condizioni controllate. Non condividere credenziali o URL degli stream. [Guida citofono](docs/INTERCOM.md).

## Release candidate hardening / Rafforzamento della release candidate

The Home and Security center both require explicit confirmation for direct arming without a PIN. Disarming and PIN-required operations remain in the native Home Assistant panel. Dashboard writes require affirmative administrator status in the UI and remain subject to HA authorization. Robot commands are checked against configured entities and advertised capabilities; robot map downloads are limited to same-origin HA image-proxy/local paths, with no redirect following for zone-map fetches. Intercom accepts a configured go2rtc stream name (letters, numbers, dot, underscore and hyphen), not a direct stream URL. Diagnostics export contains aggregate counts only; configuration backups are not anonymous. Client-side checks are not a security boundary or an independent certification. Real integrations and authorization still require supervised testing.

Home e Centro sicurezza chiedono conferma esplicita per l'attivazione diretta senza PIN. Disattivazione e operazioni con PIN restano nel pannello nativo. Il salvataggio richiede la conferma dello stato amministratore nell'interfaccia, oltre alle autorizzazioni HA. I comandi del robot verificano entità e capacità; le mappe sono limitate ai percorsi locali o proxy immagini della stessa origine, senza seguire reindirizzamenti nelle richieste della mappa a zone. Il citofono accetta il nome dello stream go2rtc (lettere, numeri, punto, trattino e underscore), non URL diretti. La diagnostica esporta solo conteggi; i backup della configurazione non sono anonimi. I controlli frontend non sostituiscono le autorizzazioni HA e non costituiscono una certificazione indipendente. Le integrazioni richiedono un collaudo supervisionato.
