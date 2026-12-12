import asyncio, json, uuid, time, re
from urllib.parse import urlparse, parse_qsl
from playwright.async_api import async_playwright

def now(): return time.strftime('%Y-%m-%dT%H:%M:%S.000Z', time.gmtime())
U = lambda n: f"00000000-0000-4000-8000-{n:012d}"
ORG1, ORG2, P1, P2, P3 = U(1), U(2), U(11), U(12), U(13)
A_ORG, A_COL = U(901), U(902)
C1, C2, C3 = U(21), U(22), U(23)
DB = {
 'profiles': [
  dict(id=ORG1, auth_id=A_ORG, modo='busco_apoyo', nombre_completo='Junta de Vecinos Los Cipreses', nombre='Junta', apellido='Cipreses', comuna='Talca', region='Maule', bio='Junta vecinal', areas_interes=[], created_at='2026-01-01', dato_contacto='org@demo.cl'),
  dict(id=ORG2, auth_id=U(903), modo='busco_apoyo', nombre_completo='Panadería Doña Rosa', nombre='Rosa', apellido='Pérez', comuna='Curicó', region='Maule', bio='Pyme', areas_interes=[], created_at='2026-01-02'),
  dict(id=P1, auth_id=A_COL, modo='colaborador', nombre_completo='Sofía Rojas', nombre='Sofía', apellido='Rojas', categoria_brinda='Arquitectura', comuna='Talca', region='Maule', bio='Arquitecta mock: planos simples para sedes', areas_interes=['Sedes'], experiencia='10 años', horas_mensuales=8, estrellas_promedio=4.5, certificados=1, created_at='2026-01-03', dato_contacto='sofia@demo.cl'),
  dict(id=P2, auth_id=U(904), modo='colaborador', nombre_completo='Carlos Muñoz', nombre='Carlos', apellido='Muñoz', categoria_brinda='Contabilidad/Gestión', comuna='Talca', region='Maule', bio='Contador mock', areas_interes=['Pymes'], experiencia='15 años', horas_mensuales=12, created_at='2026-01-04'),
  dict(id=P3, auth_id=U(905), modo='colaborador', nombre_completo='María Soto', nombre='María', apellido='Soto', categoria_brinda='Derecho/Legal', comuna='Valparaíso', region='Valparaíso', bio='Abogada mock', areas_interes=['Familia'], horas_mensuales=6, created_at='2026-01-05'),
 ],
 'casos': [
  dict(id=C1, org_id=ORG1, titulo='[MOCK] Reparar techo de la sede', descripcion='Caso servido por el stub', categoria='Arquitectura/Habitabilidad', fecha_limite='2027-01-30', ubicacion='Talca', estado='abierto', created_at='2026-02-01'),
  dict(id=C2, org_id=ORG2, titulo='[MOCK] Ordenar cuentas', descripcion='Caso servido por el stub', categoria='Contabilidad/Gestión', fecha_limite='2027-01-10', ubicacion='Curicó', estado='abierto', created_at='2026-02-02'),
  dict(id=C3, org_id=ORG1, titulo='[MOCK] Taller de movilidad', descripcion='Caso servido por el stub', categoria='Kinesiología', fecha_limite=None, ubicacion='Talca', estado='abierto', created_at='2026-02-03'),
 ],
 'postulaciones': [dict(id=U(31), caso_id=C1, profesional_id=P1, horas_estimadas=8, estado='en_prematch', created_at='2026-03-01')],
 'prematch_preguntas': [], 'matches': [], 'resenas': [], 'certificados': [],
}
USERS = {'org@demo.cl': A_ORG, 'colab@demo.cl': A_COL}
CORS = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'content-range'}

def view(name):
    if name == 'casos_con_equidad':
        out = []
        for c in DB['casos']:
            o = next((p for p in DB['profiles'] if p['id'] == c['org_id']), {})
            out.append({**c, 'org_nombre': o.get('nombre_completo'), 'org_comuna': o.get('comuna'), 'org_region': o.get('region'), 'apoyo_reciente': c['id'] == C2})
        return out
    return DB.setdefault(name, [])

def sval(v): return str(v).lower() if isinstance(v, bool) else ('null' if v is None else str(v))
def matches(row, filters):
    for col, expr in filters:
        op, _, val = expr.partition('.')
        rv = sval(row.get(col))
        if op == 'eq' and rv != val: return False
        if op == 'neq' and rv == val: return False
        if op == 'in':
            vals = [x.strip().strip('"') for x in val.strip('()').split(',')]
            if rv not in vals: return False
        if op == 'is' and rv != val: return False
    return True

def user_obj(aid, email): return {'id': aid, 'aud': 'authenticated', 'role': 'authenticated', 'email': email, 'app_metadata': {}, 'user_metadata': {}, 'created_at': now()}
def session(aid, email): return {'access_token': 'mock.' + aid, 'token_type': 'bearer', 'expires_in': 3600, 'expires_at': int(time.time()) + 3600, 'refresh_token': 'r-' + aid, 'user': user_obj(aid, email)}

async def handle(route):
    req = route.request; u = urlparse(req.url); m = req.method
    def ok(body, status=200, extra=None):
        h = {**CORS, 'content-type': 'application/json', **(extra or {})}
        return route.fulfill(status=status, headers=h, body='' if body is None else json.dumps(body))
    if m == 'OPTIONS': return await ok(None, 204)
    print(m, u.path, u.query[:120], flush=True)
    if u.path.startswith('/auth/v1/'):
        body = json.loads(req.post_data or '{}')
        if u.path.endswith('/token'):
            email = body.get('email'); aid = USERS.get(email)
            if not aid or body.get('password') != 'demo123':
                return await ok({'error': 'invalid_grant', 'error_description': 'Invalid login credentials', 'msg': 'Invalid login credentials', 'code': 400}, 400)
            return await ok(session(aid, email))
        if u.path.endswith('/signup'):
            aid = str(uuid.uuid4()); USERS[body['email']] = aid
            return await ok(session(aid, body['email']))
        if u.path.endswith('/logout'): return await ok(None, 204)
        if u.path.endswith('/user'):
            tok = req.headers.get('authorization', '').split('mock.')[-1]
            email = next((e for e, a in USERS.items() if a == tok), 'x@demo.cl')
            return await ok(user_obj(tok, email))
        return await ok({})
    if u.path.startswith('/rest/v1/'):
        table = u.path.split('/')[-1]; rows = view(table)
        q = parse_qsl(u.query, keep_blank_values=True)
        filters = [(k, v) for k, v in q if k not in ('select', 'order', 'limit', 'offset', 'columns', 'on_conflict')]
        params = dict(q); single = 'vnd.pgrst.object' in req.headers.get('accept', '')
        if m in ('GET', 'HEAD'):
            res = [r for r in rows if matches(r, filters)]
            if 'order' in params:
                col, *rest = params['order'].split('.')
                res.sort(key=lambda r: sval(r.get(col)), reverse='desc' in rest)
            if 'limit' in params: res = res[:int(params['limit'])]
            cr = {'content-range': f"0-{max(len(res)-1,0)}/{len(res)}"}
            if m == 'HEAD': return await ok(None, 200, cr)
            if single:
                if len(res) != 1: return await ok({'code': 'PGRST116', 'message': 'not single'}, 406)
                return await ok(res[0], 200, cr)
            return await ok(res, 200, cr)
        if m == 'POST':
            data = json.loads(req.post_data or '[]'); data = data if isinstance(data, list) else [data]
            new = []
            for d in data:
                if table == 'postulaciones' and any(p['caso_id'] == d.get('caso_id') and p['profesional_id'] == d.get('profesional_id') for p in rows):
                    return await ok({'code': '23505', 'message': 'duplicate'}, 409)
                r = {'id': str(uuid.uuid4()), 'created_at': now(), 'generado_at': now(), 'estado': 'abierto' if table == 'casos' else None, **d}
                rows.append(r); new.append(r)
            return await ok(new[0] if single else new, 201)
        if m == 'PATCH':
            data = json.loads(req.post_data or '{}'); res = [r for r in rows if matches(r, filters)]
            for r in res: r.update(data)
            if single: return await ok(res[0] if res else {}, 200)
            return await ok(res, 200)
        if m == 'DELETE':
            DB[table] = [r for r in rows if not matches(r, filters)]; return await ok([], 200)
    if u.path.startswith('/storage/v1/'): return await ok({'Key': 'casos-media/x'})
    return await ok({}, 404)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.connect_over_cdp('http://localhost:29229')
        ctx = b.contexts[0]
        await ctx.route('https://mock-supabase.example.com/**', handle)
        print('MOCK READY', flush=True)
        while True: await asyncio.sleep(3600)
asyncio.run(main())
