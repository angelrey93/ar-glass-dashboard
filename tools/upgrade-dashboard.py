"""Convert room cards to subviews and export YAML. Never writes HA storage."""
from copy import deepcopy
from pathlib import Path
import json
import re
import sys
import unicodedata
import yaml

DASHBOARD = 'ar-glass-universal'
ROOM = 'custom:ar-glass-universal-room'
OVERVIEW = 'custom:ar-glass-universal-overview'
PROFILES = {
    'living': ('Soggiorno', 'mdi:sofa', '#fbbf24'),
    'cucina': ('Cucina', 'mdi:stove', '#fb923c'),
    'camera': ('Camera da letto', 'mdi:bed-double', '#c4b5fd'),
    'cameretta': ('Cameretta', 'mdi:bed-single', '#f9a8d4'),
    'studio': ('Studio', 'mdi:desk', '#7dd3fc'),
    'corridoio': ('Corridoio', 'mdi:door-open', '#6ee7b7'),
    'garage': ('Garage', 'mdi:garage', '#a5b4fc'),
    'custom': ('Stanza', 'mdi:home-outline', '#7dd3fc'),
}
DOMAINS = {
    'climate': ('Comfort', 'thermostat'),
    'light': ('Illuminazione', 'light'),
    'cover': ('Tapparelle', 'cover'),
    'switch': ('Dispositivi', 'switch'),
    'input_boolean': ('Dispositivi', 'switch'),
    'media_player': ('Multimedia', 'media'),
    'sensor': ('Sensori', 'sensor'),
    'binary_sensor': ('Sensori', 'sensor'),
}
def cards_in(data):
    if isinstance(data, dict):
        if data.get('type') == ROOM:
            yield data
        for value in data.values():
            yield from cards_in(value)
    elif isinstance(data, list):
        for value in data:
            yield from cards_in(value)

def safe_slug(name):
    ascii_name = unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode()
    return re.sub('[^a-z0-9]+', '-', ascii_name.lower()).strip('-') or 'stanza'

def make_card(entity, room):
    domain = entity.split('.')[0]
    group, suffix = DOMAINS.get(domain, ('Altri dispositivi', None))
    if not suffix:
        return group, {'type': 'tile', 'entity': entity, 'tap_action': {'action': 'more-info'}}
    card = {'type': 'custom:ar-glass-universal-' + suffix, 'entity': entity}
    if suffix == 'sensor':
        card['profile'] = 'generic'
    if suffix == 'thermostat' and room.get('temperature_entity'):
        card['room_sensor'] = room['temperature_entity']
    if suffix == 'switch':
        card['confirm'] = True
    card['grid_options'] = {'columns': 'full' if suffix in ('thermostat', 'light', 'cover') else 6, 'rows': 'auto'}
    return group, card

def migrate(data):
    result = deepcopy(data)
    views = result['views']
    paths = {v.get('path') for v in views}
    home = next((v for v in views if v.get('path') == 'home'), views[0])
    for room in list(cards_in(home)):
        name, icon, accent = PROFILES.get(room.get('profile'), PROFILES['custom'])
        name = room.get('name') or name
        icon = room.get('icon') or icon
        accent = room.get('accent') or accent
        existing = room.get('navigation_path','')
        if existing:
            # Leave manually created destinations untouched.
            continue
        base = safe_slug(name)
        path = base
        suffix = 2
        while path in paths:
            path = f'{base}-{suffix}'
            suffix += 1
        paths.add(path)
        room['navigation_path'] = f'/{DASHBOARD}/{path}'
        room['detail'] = 'Apri stanza'
        heading = {'type': OVERVIEW,'mode':'room_header','name':name,'icon':icon,'accent':accent,
                   'grid_options': {'columns':'full','rows':'auto'}}
        if room.get('temperature_entity'):
            heading['entity'] = room['temperature_entity']
        section = {'type':'grid','column_span':2,'cards':[heading]}
        ids = list(dict.fromkeys(e for e in [*(room.get('controls') or []), room.get('climate_entity'),
                    room.get('light_entity'),room.get('humidity_entity')] if isinstance(e,str) and re.fullmatch(r'[a-z0-9_]+\.[a-z0-9_]+',e)))
        groups = {}
        for entity in ids:
            group, card = make_card(entity, room)
            groups.setdefault(group,[]).append(card)
        sections = [section]
        for group,cards in groups.items():
            sections.append({'type':'grid','cards':[{'type':'heading','heading':group},*cards]})
        if not groups:
            sections.append({'type':'grid','cards':[{'type':'heading','heading':'Dispositivi'}]})
        views.append({'title':name,'path':path,'icon':icon,'subview':True,'type':'sections','max_columns':2,
                      'dense_section_placement':False,'sections':sections})
    return result

def load_live():
    storage=Path('/config/.storage')
    registry=json.loads((storage/'lovelace_dashboards').read_text())
    items=registry['data']['items']
    candidates=[item for item in items if item.get('url_path')==DASHBOARD]
    if len(candidates)!=1:
        raise SystemExit('Dashboard Universal non trovata o ambigua. Nessuna modifica effettuata.')
    id=candidates[0]['id']
    if not re.fullmatch(r'[A-Za-z0-9_-]+',id):
        raise SystemExit('Identificativo dashboard non valido.')
    return json.loads((storage/('lovelace.'+id)).read_text())['data']['config']

if __name__ == '__main__':
    if len(sys.argv)>1:
        source=yaml.safe_load(Path(sys.argv[1]).read_text())
    else:
        source=load_live()
    if not isinstance(source,dict) or not source.get('views'):
        raise SystemExit('Configurazione dashboard non valida.')
    print(yaml.safe_dump(migrate(source),allow_unicode=True,sort_keys=False),end='')
