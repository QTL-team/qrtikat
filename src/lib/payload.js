// Turns form values into the exact text stored in a QR code (links, UPI, WhatsApp, Wi-Fi).

export const TYPES = {
  link: {
    label: 'Link',
    fields: [
      { id: 'url', label: 'Web address', placeholder: 'yourshop.in', required: true, autocomplete: 'off' },
    ],
  },
  upi: {
    label: 'UPI',
    fields: [
      { id: 'pa', label: 'UPI ID', placeholder: 'yourshop@bank', required: true, autocomplete: 'off' },
      { id: 'pn', label: 'Name the payer sees', placeholder: 'Your shop name', required: true, autocomplete: 'off' },
      {
        id: 'am', label: 'Amount in ₹', placeholder: '250', hint: 'Leave empty to let them type it',
        inputmode: 'decimal', required: false, autocomplete: 'off',
      },
      { id: 'tn', label: 'Note', placeholder: 'Table 4', required: false, autocomplete: 'off' },
    ],
  },
  whatsapp: {
    label: 'WhatsApp',
    fields: [
      { id: 'phone', label: 'WhatsApp number', placeholder: '98765 43210', inputmode: 'tel', required: true, autocomplete: 'off' },
      { id: 'text', label: 'Message they send you', placeholder: 'Hi, I want to order', type: 'textarea', required: false, autocomplete: 'off' },
    ],
  },
  wifi: {
    label: 'Wi-Fi',
    fields: [
      { id: 'ssid', label: 'Network name', placeholder: 'Cafe Guest', required: true, autocomplete: 'off' },
      {
        id: 'security', label: 'Security', type: 'select', placeholder: 'Choose one', required: true, autocomplete: 'off',
        options: [['WPA', 'Password (WPA)'], ['nopass', 'No password']],
      },
      { id: 'password', label: 'Password', placeholder: '8 to 63 characters', required: false, autocomplete: 'off' },
    ],
  },
};

const clean = (v) => String(v ?? '').trim();
const enc = (v) => encodeURIComponent(v);
const bad = (errors) => ({ ok: false, errors });
const good = (text, opens) => ({ ok: true, text, opens });

function safeDecode(s) {
  try {
    return decodeURI(s);
  } catch {
    return s;
  }
}

// ---- Link ----------------------------------------------------------------
// A scheme is letters followed by ":" that is not followed by a digit (so "localhost:3000" is not a scheme).
const SCHEME = /^([a-z][a-z0-9+.-]*):(?!\d)/i;
const LINK_ERROR = 'Check the web address, it should look like yourshop.in.';

function buildLink(values) {
  const raw = clean(values.url);
  if (!raw) return bad({ url: 'Enter a web address, like yourshop.in.' });

  const m = raw.match(SCHEME);
  const scheme = m ? m[1].toLowerCase() : null;
  if (scheme && scheme !== 'http' && scheme !== 'https') {
    return bad({ url: 'Only web addresses starting with http:// or https:// work here.' });
  }

  const withScheme = scheme ? raw : `https://${raw}`;
  let url;
  try {
    url = new URL(withScheme);
  } catch {
    return bad({ url: LINK_ERROR });
  }
  if (!(url.hostname.includes('.') || url.hostname === 'localhost')) {
    return bad({ url: LINK_ERROR });
  }

  // URL adds a "/" to a bare domain; drop it again unless the person typed a path.
  const rest = withScheme.replace(/^https?:\/\//i, '');
  let text = url.href;
  if (url.pathname === '/' && !rest.split(/[?#]/)[0].includes('/')) {
    text = text.replace(/\/(?=[?#]|$)/, '');
  }

  const path = url.pathname === '/' ? '' : safeDecode(url.pathname);
  return good(text, `Opens ${url.host}${path}`);
}

// ---- UPI -----------------------------------------------------------------
const UPI_ID = /^[A-Za-z0-9._-]{2,}@[A-Za-z][A-Za-z0-9]*$/;
const AMOUNT = /^\d+(\.\d{1,2})?$/;

function buildUpi(values) {
  const errors = {};
  const pa = clean(values.pa);
  const pn = clean(values.pn);
  const tn = clean(values.tn);
  const amRaw = clean(values.am).replace(/[₹,]/g, '');

  if (!pa) errors.pa = 'Enter your UPI ID, like yourshop@bank.';
  else if (!UPI_ID.test(pa)) errors.pa = 'A UPI ID looks like name@bank.';
  if (!pn) errors.pn = 'Enter the name the payer will see, like your shop name.';

  let amount = '';
  if (amRaw) {
    if (!AMOUNT.test(amRaw)) {
      errors.am = 'Enter the amount in rupees, like 250 or 250.50.';
    } else if (Number(amRaw) <= 0 || Number(amRaw) > 100000) {
      errors.am = 'The amount must be between ₹1 and ₹1,00,000, or left empty.';
    } else {
      amount = Number(amRaw).toFixed(2);
    }
  }
  if (Object.keys(errors).length) return bad(errors);

  const params = [`pa=${pa}`, `pn=${enc(pn)}`];
  if (amount) params.push(`am=${amount}`);
  params.push('cu=INR');
  if (tn) params.push(`tn=${enc(tn)}`);

  const opens = amount
    ? `Pays ₹${Number(amount)} to ${pa}`
    : `Opens a payment to ${pa} where they type the amount`;
  return good(`upi://pay?${params.join('&')}`, opens);
}

// ---- WhatsApp ------------------------------------------------------------
function buildWhatsapp(values) {
  let s = clean(values.phone).replace(/[\s\-()]/g, '');
  if (s.startsWith('+')) s = s.slice(1);
  else if (s.startsWith('00')) s = s.slice(2);

  let digits = '';
  if (!s) return bad({ phone: 'Enter the WhatsApp number, like 98765 43210.' });
  if (!/^\d+$/.test(s)) return bad({ phone: 'Use only digits in the WhatsApp number, like 98765 43210.' });
  if (/^[6-9]\d{9}$/.test(s)) digits = `91${s}`;
  else if (/^0[6-9]\d{9}$/.test(s)) digits = `91${s.slice(1)}`;
  else if (s.length >= 8 && s.length <= 15) digits = s;
  else {
    return bad({ phone: 'A WhatsApp number needs 10 digits, or the country code and number, like 98765 43210.' });
  }

  const message = clean(values.text);
  const text = `https://wa.me/${digits}` + (message ? `?text=${enc(message)}` : '');
  const shown = digits.length === 12 && digits.startsWith('91')
    ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
    : `+${digits}`;
  const opens = `Starts a WhatsApp chat with ${shown}` + (message ? ' with your message filled in' : '');
  return good(text, opens);
}

// ---- Wi-Fi ---------------------------------------------------------------
// Escape \ ; , : " in every value, in one pass so backslashes are not escaped twice.
const esc = (v) => v.replace(/([\\;,:"])/g, '\\$1');

function buildWifi(values) {
  const errors = {};
  const ssid = clean(values.ssid);
  const security = clean(values.security) || 'WPA';
  const password = values.password == null ? '' : String(values.password); // not trimmed

  if (!ssid) errors.ssid = 'Enter the Wi-Fi network name exactly as it shows on the phone.';
  if (security !== 'WPA' && security !== 'nopass') {
    errors.security = 'Choose Password (WPA) or No password.';
  } else if (security === 'WPA') {
    const len = [...password].length;
    if (len === 0) errors.password = 'Enter the Wi-Fi password.';
    else if (len < 8 || len > 63) errors.password = 'The Wi-Fi password needs 8 to 63 characters.';
  }
  if (Object.keys(errors).length) return bad(errors);

  const text = security === 'nopass'
    ? `WIFI:T:nopass;S:${esc(ssid)};;`
    : `WIFI:T:WPA;S:${esc(ssid)};P:${esc(password)};;`;
  return good(text, `Joins the Wi-Fi network ${ssid}`);
}

// ---- Entry point ---------------------------------------------------------
const BUILDERS = { link: buildLink, upi: buildUpi, whatsapp: buildWhatsapp, wifi: buildWifi };

export function buildPayload(type, values) {
  if (!Object.hasOwn(BUILDERS, type)) return bad({ type: 'Pick a code type first.' });
  return BUILDERS[type](values ?? {});
}
