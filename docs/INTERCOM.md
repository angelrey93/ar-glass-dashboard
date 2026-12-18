# Ring Intercom / Citofono Ring

[Italiano](#italiano) · [English](#english) · [Setup](SETUP.md)

## Italiano

La card Citofono è facoltativa. La chiamata, l'apertura e l'audio sono tre funzioni distinte: puoi utilizzare le prime due anche senza audio. AR Glass non installa Ring, non crea entità, non autentica account Ring e non configura go2rtc automaticamente.

### 1. Prerequisiti e scelta dell’integrazione

- Configura il tuo Ring Intercom nell'app Ring, quindi aggiungi [l'integrazione Ring ufficiale](https://www.home-assistant.io/integrations/ring/) in **Impostazioni → Dispositivi e servizi**. Verifica che il dispositivo e le entità siano disponibili.
- L'integrazione ufficiale espone un pulsante di apertura per gli intercom compatibili e usa entità evento per le chiamate nelle versioni recenti. Se utilizzi già [Ring-MQTT](https://github.com/tsightler/ring-mqtt), puoi usare il suo sensore binario Ding; non è obbligatorio installare entrambe le integrazioni. Ring-MQTT da solo non fornisce audio bidirezionale per Ring Intercom.
- Per l'audio occorre **[WebRTC Camera](https://github.com/AlexxIT/WebRTC)** installato e configurato, e uno stream in [go2rtc](https://github.com/AlexxIT/go2rtc) che supporti realmente audio bidirezionale con il tuo modello. Il [supporto Ring di go2rtc](https://github.com/AlexxIT/go2rtc/blob/master/internal/ring/README.md) riguarda sorgenti Ring compatibili; non tutti gli intercom o le versioni sono supportati. Usa il percorso di configurazione indicato dal progetto, verifica lo stream prima di usare AR Glass e non esporre pubblicamente il servizio go2rtc. Non inserire token o password nella dashboard.
- Accedi tramite HTTPS e consenti il microfono solo durante una chiamata. Il browser deve supportare WebRTC. Non disabilitare le protezioni del browser per far funzionare l'audio.

### Audio facoltativo: preparare lo stream

1. Installa e configura WebRTC Camera seguendo la sua guida ufficiale. Assicurati che il componente sia collegato al server go2rtc che utilizzerai.
2. Nella WebUI privata di go2rtc, se la versione dispone della sorgente Ring, apri **Add → Ring**, segui l'autenticazione prevista dal progetto e verifica che il tuo modello sia effettivamente elencato. La sorgente Ring è documentata a partire dalla v1.9.13; il supporto per un modello specifico non è implicito. Se il dispositivo non è compatibile, lascia lo stream vuoto e usa l'app Ring per la conversazione.
3. Se la sorgente supporta audio nei due sensi, crea/nomina lo stream (ad esempio `example-ring-intercom`) e provalo in WebRTC Camera tramite HTTPS. Una card WebRTC temporanea può usare `url: example-ring-intercom`, `mode: webrtc` e `media: audio,microphone`; verifica il funzionamento secondo la documentazione WebRTC. Termina la prova e controlla che il microfono venga rilasciato.
4. Copia nella card AR Glass **solo il nome dello stream** (lettere, numeri, punto, trattino e underscore; dalla v1.0.0-rc.1 non sono accettati URL diretti). Non copiare URL con credenziali, token Ring o ID privati; non aprire porte pubbliche per questa funzione.

### 2. Individua le entità

In **Strumenti per sviluppatori → Stati**, cerca il nome del citofono o Ding. Verifica l'entità facendo suonare il citofono mentre sei presente.

| Campo nel wizard | Selezione | Esempio fittizio |
|---|---|---|
| Sensore chiamata | Evento Ring di chiamata (`event.*`) oppure sensore binario Ding (`binary_sensor.*`) | `event.example_doorbell_ding` oppure `binary_sensor.example_doorbell_ding` |
| Pulsante apertura portone | Pulsante di apertura effettivo, normalmente dell'integrazione Ring ufficiale (`button.*`) | `button.example_open_door` |
| Nome stream go2rtc (audio facoltativo) | Nome esatto dello stream già configurato nel go2rtc usato da WebRTC Camera | `example-ring-intercom` |
| Durata massima (editor card) | 15–120 secondi; il wizard usa 120 | `120` |

Il sensore binario deve passare a `on` alla chiamata; l'evento deve aggiornare il timestamp alla chiamata. Non scegliere eventi di apertura, movimento, batteria o generici: la card non distingue i tipi di evento nello stesso ID. L'apertura **non viene assegnata automaticamente**. Non selezionare un pulsante di riavvio, uno switch o una serratura `lock.*`: questa card usa esclusivamente `button.press`.

### 3. Configurazione in AR Glass

**Nuova dashboard:** nella procedura guidata, fase **Funzioni**, attiva Citofono. Seleziona i due campi riconosciuti e, se disponibile, lo stream. Se non trovi l'entità, attiva «Mostra altri eventi e pulsanti» e verifica attentamente il candidato. Se non hai uno stream funzionante, lascia il campo vuoto: Rispondi resta disabilitato, ma chiamata e apertura possono funzionare.

**Dashboard esistente:** modifica la Home, aggiungi **AR Glass Dashboard · Citofono**, imposta i campi e salva. Non ricreare la dashboard. In alternativa usa una scheda manuale:

```yaml
type: custom:ar-glass-universal-intercom
name: Citofono
ding: binary_sensor.example_doorbell_ding
door: button.example_open_door
stream: example-ring-intercom
duration: 120
grid_options:
  columns: full
  rows: auto
```

Sostituisci gli ID dimostrativi con quelli effettivi. Puoi usare un'entità `event.*` per `ding`. Ometti i campi non disponibili. La card non deve essere usata come unico metodo di apertura o risposta.

### 4. Collaudo e problemi comuni

1. Suona il citofono in condizioni controllate: deve apparire «Chiamata in arrivo». Il sensore binario mostra lo stato fino al reset; il timestamp evento viene considerato recente per circa 45 secondi.
2. Verifica Rispondi solo dopo avere collaudato lo stream audio. Concedi il microfono se richiesto; verifica ascolto e voce, poi premi Termina.
3. Verifica che la chiamata termini anche allo scadere della durata. Non lasciare il microfono attivo inutilmente.
4. Per il portone, controlla prima il pulsante nativo di Home Assistant in condizioni sicure e autorizzate. In AR Glass verifica la comparsa della conferma; annullandola non deve partire alcun comando. Esegui una prova reale solo con una persona presente e autorizzata.
5. Se «Evento non disponibile», verifica l'ID e lo stato. Se Rispondi è disabilitato, manca lo stream; se WebRTC Camera non è caricato, verifica l'integrazione e la risorsa. Se il microfono non funziona, verifica HTTPS, permessi e compatibilità del browser. Se l'apertura è disabilitata, controlla che il pulsante esista e non sia indisponibile.

Non condividere credenziali Ring, token, indirizzi privati, URL di stream o registrazioni audio nelle issue. La dashboard non aggiunge una funzione di riconoscimento facciale o un PIN proprio: usa i controlli nativi e l'app Ring come alternativa.

## English

The optional Intercom card separates ring detection, door release and audio. Ring detection and door release can work without a configured audio stream. AR Glass does not install or authenticate Ring or create go2rtc streams.

1. Provision the device in the Ring app, add the [official Ring integration](https://www.home-assistant.io/integrations/ring/) and inspect the device entities. On current Home Assistant releases, select the dedicated doorbell event. A pre-existing [Ring-MQTT](https://github.com/tsightler/ring-mqtt) installation may expose a Ding binary sensor instead. Ring-MQTT alone does not provide two-way audio for Ring Intercom.
2. In Developer Tools → States, verify which entity changes when someone rings. Choose the specific ring event (`event.*`, timestamp state) or Ding (`binary_sensor.*`, on/off). Do not choose a generic event that also reports unlock or motion.
3. Explicitly choose the official door-release `button.*` entity. The card calls `button.press` only after user confirmation; a `lock.*`, switch or restart button is not a suitable substitute.
4. For audio, install/configure [WebRTC Camera](https://github.com/AlexxIT/WebRTC) and a compatible [go2rtc](https://github.com/AlexxIT/go2rtc) stream with actual two-way audio. Check [go2rtc Ring source support](https://github.com/AlexxIT/go2rtc/blob/master/internal/ring/README.md) for your version and model. Ring camera support does not guarantee intercom support. If your go2rtc version offers the Ring source (documented since v1.9.13), use its private WebUI Add → Ring, follow its authentication flow, and check that your actual device is listed. Create/name a compatible stream and test it through WebRTC Camera over HTTPS, then enter only the stream name in AR Glass (letters, numbers, dot, hyphen and underscore; direct URLs are rejected since v1.0.0-rc.1). If the device is not supported, leave audio unset and use the Ring app. Do not expose go2rtc publicly or enter credentials in dashboard fields. Use HTTPS and microphone permission.
5. New dashboard: enable Intercom in the Features step; select the ring event, door button and optional stream name. Use “Show other events and buttons” if necessary. Existing dashboard: add **AR Glass Dashboard · Intercom** on Home and use its editor or the YAML example above. Replace all fictional IDs and omit unavailable fields. Duration is 120 seconds by default (15–120 in the editor).
6. Test ringing, audio start/stop, timeout and the door confirmation separately. Cancel confirmation first; test actual opening only in controlled conditions with an authorized person present. The native controls and Ring app remain the fallback.

Troubleshooting: “Event unavailable” means the selected event is missing or unavailable; a disabled Answer usually means no stream; a missing WebRTC Camera resource prevents audio; microphone issues require checking HTTPS and permission. Door release requires a valid available button. Never post credentials or private stream URLs in issues.

[Ring integration](https://www.home-assistant.io/integrations/ring/) · [Ring-MQTT Intercom limitations](https://github.com/tsightler/ring-mqtt/discussions/1080) · [WebRTC Camera two-way audio](https://github.com/AlexxIT/WebRTC#two-way-audio)
