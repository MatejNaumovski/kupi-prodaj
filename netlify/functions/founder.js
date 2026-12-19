// d:\Documents\Gemini JB\kupi-prodaj\netlify\functions\founder.js
'use strict';

const FOUNDER_EMAIL = String(process.env.FOUNDER_EMAIL || '').trim().toLowerCase();
const FOUNDER_PHONES = new Set(
  String(process.env.FOUNDER_PHONES || '')
    .split(',')
    .map((p) => p.replace(/[^\d]/g, ''))
    .filter(Boolean)
);

function normalizePhone(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

function isFounderUser(user) {
  if (!user) return false;
  const email = String(user.email || '').trim().toLowerCase();
  if (email && email === FOUNDER_EMAIL) return true;
  const phone = normalizePhone(user.phone || user.user_metadata?.phone);
  if (phone && FOUNDER_PHONES.has(phone)) return true;
  return false;
}

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  const authHeader = event.headers.authorization || event.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { statusCode: 401, headers, body: JSON.stringify({ isFounder: false, error: 'Unauthorized' }) };
  }

  const supabaseUrl = process.env.SUPABASE_URL || 'https://pcfudtyfzgzcxpwgokab.supabase.co';
  const anonKey = process.env.SUPABASE_ANON_KEY || 'sb_publishable_4D2KkGh0RCN1O2brD2YrbA_vcJp6xcq';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  try {
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: anonKey || serviceKey
      }
    });
    if (!userRes.ok) {
      return { statusCode: 401, headers, body: JSON.stringify({ isFounder: false }) };
    }
    const user = await userRes.json();
    const founder = isFounderUser(user);

    if (event.httpMethod === 'GET') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(founder ? { isFounder: true, badge: 'Основач' } : { isFounder: false })
      };
    }

    if (event.httpMethod === 'DELETE') {
      if (!founder) {
        return { statusCode: 403, headers, body: JSON.stringify({ error: 'Forbidden' }) };
      }
      const listingId = Number(event.queryStringParameters?.id);
      if (!Number.isInteger(listingId) || listingId <= 0) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid listing id' }) };
      }
      if (!serviceKey) {
        return {
          statusCode: 500,
          headers,
          body: JSON.stringify({ error: 'SUPABASE_SERVICE_ROLE_KEY is not configured in Netlify env.' })
        };
      }
      const delRes = await fetch(`${supabaseUrl}/rest/v1/listings?id=eq.${listingId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
          Prefer: 'return=minimal'
        }
      });
      if (!delRes.ok) {
        const msg = await delRes.text();
        return { statusCode: delRes.status, headers, body: JSON.stringify({ error: msg }) };
      }
      return { statusCode: 200, headers, body: JSON.stringify({ deleted: true, id: listingId }) };
    }

    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message || 'Server error' }) };
  }
};
