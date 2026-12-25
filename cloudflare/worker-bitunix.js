// Intermediario de Gráficos para Bitunix (Cloudflare Worker, plan gratis).
// Solo lee DATOS PÚBLICOS de mercado de Bitunix (velas, precios e historial de financiación).
// No usa claves, no ve tu cuenta y no puede operar ni mover dinero.
const PERMITIDO = ['/api/v1/futures/market/kline', '/api/v1/futures/market/tickers', '/api/v1/futures/market/get_funding_rate_history'];

export default {
  async fetch(request) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': '*',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (request.method !== 'GET' || !PERMITIDO.includes(url.pathname)) {
      return new Response('Gráficos: intermediario de Bitunix funcionando', { status: url.pathname === '/' ? 200 : 403, headers: cors });
    }
    const r = await fetch('https://fapi.bitunix.com' + url.pathname + url.search, {
      headers: { 'Accept': 'application/json' },
    });
    const h = new Headers(cors);
    h.set('Content-Type', 'application/json');
    h.set('Cache-Control', 'no-store');
    return new Response(await r.text(), { status: r.status, headers: h });
  },
};
