import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { TYPES, buildPayload } from '../src/lib/payload.js';

const okText = (type, values) => {
  const r = buildPayload(type, values);
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  return r.text;
};
const errorsOf = (type, values) => {
  const r = buildPayload(type, values);
  assert.equal(r.ok, false, `expected an error, got ${r.text}`);
  return r.errors;
};

describe('TYPES', () => {
  test('keys are link, upi, whatsapp, wifi in order with labels', () => {
    assert.deepEqual(Object.keys(TYPES), ['link', 'upi', 'whatsapp', 'wifi']);
    assert.deepEqual(
      Object.values(TYPES).map((t) => t.label),
      ['Link', 'UPI', 'WhatsApp', 'Wi-Fi'],
    );
  });

  test('field ids and specific attributes match the spec', () => {
    const ids = (t) => TYPES[t].fields.map((f) => f.id);
    assert.deepEqual(ids('link'), ['url']);
    assert.deepEqual(ids('upi'), ['pa', 'pn', 'am', 'tn']);
    assert.deepEqual(ids('whatsapp'), ['phone', 'text']);
    assert.deepEqual(ids('wifi'), ['ssid', 'security', 'password']);
    const field = (t, id) => TYPES[t].fields.find((f) => f.id === id);
    assert.equal(field('upi', 'am').inputmode, 'decimal');
    assert.equal(field('upi', 'am').hint, 'Leave empty to let them type it');
    assert.equal(field('upi', 'tn').required, false);
    assert.equal(field('whatsapp', 'phone').inputmode, 'tel');
    assert.equal(field('whatsapp', 'text').type, 'textarea');
    assert.deepEqual(field('wifi', 'security').options, [['WPA', 'Password (WPA)'], ['nopass', 'No password']]);
    assert.equal(field('link', 'url').label, 'Web address');
    assert.equal(field('link', 'url').placeholder, 'yourshop.in');
  });
});

describe('general', () => {
  test('unknown type is an error', () => {
    assert.ok(errorsOf('bogus', {}).type);
  });

  test('missing values object is handled', () => {
    assert.ok(errorsOf('link').url);
    assert.ok(errorsOf('upi').pa);
    assert.ok(errorsOf('whatsapp').phone);
    assert.ok(errorsOf('wifi').ssid);
  });

  test('values are trimmed and non-strings are tolerated', () => {
    assert.equal(okText('link', { url: '   yourshop.in  ' }), 'https://yourshop.in');
    assert.equal(okText('whatsapp', { phone: 9876543210 }), 'https://wa.me/919876543210');
    assert.ok(errorsOf('link', { url: null }).url);
  });
});

describe('link', () => {
  test('adds https:// to a bare domain without a trailing slash', () => {
    const r = buildPayload('link', { url: 'yourshop.in' });
    assert.deepEqual(r, { ok: true, text: 'https://yourshop.in', opens: 'Opens yourshop.in' });
  });

  test('keeps a trailing slash the user typed', () => {
    assert.equal(okText('link', { url: 'https://yourshop.in/' }), 'https://yourshop.in/');
  });

  test('keeps http and an existing path', () => {
    assert.equal(okText('link', { url: 'http://shop.in/menu' }), 'http://shop.in/menu');
    assert.equal(okText('link', { url: 'yourshop.in/menu' }), 'https://yourshop.in/menu');
  });

  test('keeps a query string on a bare domain without adding a slash', () => {
    assert.equal(okText('link', { url: 'shop.in?ref=qr' }), 'https://shop.in?ref=qr');
  });

  test('keeps non-ASCII (Hindi) paths working through the URL class', () => {
    const r = buildPayload('link', { url: 'yourshop.in/चाय' });
    assert.equal(r.ok, true);
    assert.equal(decodeURIComponent(new URL(r.text).pathname), '/चाय');
    assert.equal(r.opens, 'Opens yourshop.in/चाय');
  });

  test('accepts localhost with a port', () => {
    assert.equal(okText('link', { url: 'localhost:3000' }), 'https://localhost:3000');
  });

  test('rejects javascript: and data: and other schemes', () => {
    for (const url of ['javascript:alert(1)', 'data:text/html,hi', 'mailto:a@b.in', 'ftp://shop.in']) {
      assert.ok(errorsOf('link', { url }).url, url);
    }
  });

  test('requires a dot in the host unless it is localhost', () => {
    assert.ok(errorsOf('link', { url: 'shop' }).url);
  });

  test('rejects spaces inside the address and empty input', () => {
    assert.ok(errorsOf('link', { url: 'my shop.in' }).url);
    assert.match(errorsOf('link', { url: '' }).url, /Enter a web address/);
  });
});

describe('upi', () => {
  test('builds the full upi link with %20 spaces, 2 decimals and INR', () => {
    const r = buildPayload('upi', { pa: 'yourshop@bank', pn: 'Ram Kirana', am: '120' });
    assert.deepEqual(r, {
      ok: true,
      text: 'upi://pay?pa=yourshop@bank&pn=Ram%20Kirana&am=120.00&cu=INR',
      opens: 'Pays ₹120 to yourshop@bank',
    });
    assert.ok(!r.text.includes('+'));
    assert.ok(r.text.includes('pa=yourshop@bank'), 'literal @ in pa');
  });

  test('omits am when empty and says the payer types the amount', () => {
    const r = buildPayload('upi', { pa: 'yourshop@bank', pn: 'Shop', am: '  ' });
    assert.equal(r.text, 'upi://pay?pa=yourshop@bank&pn=Shop&cu=INR');
    assert.equal(r.opens, 'Opens a payment to yourshop@bank where they type the amount');
  });

  test('accepts commas in the amount and normalises to 2 decimals', () => {
    assert.match(okText('upi', { pa: 'a1@bank', pn: 'X', am: '1,200' }), /&am=1200\.00&/);
    assert.match(okText('upi', { pa: 'a1@bank', pn: 'X', am: '1,200.5' }), /&am=1200\.50&/);
    assert.match(okText('upi', { pa: 'a1@bank', pn: 'X', am: '99.5' }), /&am=99\.50&/);
    assert.match(okText('upi', { pa: 'a1@bank', pn: 'X', am: '₹250' }), /&am=250\.00&/);
  });

  test('accepts the maximum amount and rejects amounts above it', () => {
    assert.match(okText('upi', { pa: 'a1@bank', pn: 'X', am: '100000' }), /&am=100000\.00&/);
    assert.ok(errorsOf('upi', { pa: 'a1@bank', pn: 'X', am: '100001' }).am);
  });

  test('rejects zero, negative, non-numeric and over-precise amounts', () => {
    for (const am of ['0', '0.00', '-5', 'abc', '10.123', '1e3']) {
      assert.ok(errorsOf('upi', { pa: 'a1@bank', pn: 'X', am }).am, am);
    }
  });

  test('pa must be name@handle with the handle starting with a letter and no dot', () => {
    assert.match(okText('upi', { pa: 'my-shop_1.2@okaxis', pn: 'X' }), /pa=my-shop_1\.2@okaxis/);
    for (const pa of ['yourshop', 'a@bank', '@bank', 'shop@1bank', 'shop@bank.com', 'shop@ba nk', 'a@b@c']) {
      assert.equal(errorsOf('upi', { pa, pn: 'X' }).pa, 'A UPI ID looks like name@bank.', pa);
    }
  });

  test('empty pa and empty pn are errors', () => {
    const e = errorsOf('upi', {});
    assert.match(e.pa, /Enter your UPI ID/);
    assert.match(e.pn, /Enter the name the payer will see/);
  });

  test('pn with Hindi text is percent-encoded and decodes back', () => {
    const r = buildPayload('upi', { pa: 'shop@bank', pn: 'शर्मा किराना', am: '50' });
    assert.equal(r.ok, true);
    const pn = new URL(r.text.replace('upi://', 'https://x/')).searchParams.get('pn');
    assert.equal(pn, 'शर्मा किराना');
    assert.ok(!r.text.includes('+'));
  });

  test('tn is optional, encoded with %20, and Hindi text round-trips', () => {
    const with_ = buildPayload('upi', { pa: 'shop@bank', pn: 'Shop', tn: '  मेज़ 4  ' });
    assert.equal(with_.ok, true);
    assert.equal(new URL(with_.text.replace('upi://', 'https://x/')).searchParams.get('tn'), 'मेज़ 4');
    assert.ok(with_.text.includes('%20'));
    assert.ok(!with_.text.includes('tn=&'));
    const without = buildPayload('upi', { pa: 'shop@bank', pn: 'Shop', tn: '' });
    assert.ok(!without.text.includes('tn='));
  });
});

describe('whatsapp', () => {
  const wa = 'https://wa.me/919876543210';
  const opens = 'Starts a WhatsApp chat with +91 98765 43210';

  test('10-digit mobile gets 91 prepended', () => {
    assert.deepEqual(buildPayload('whatsapp', { phone: '98765 43210' }), { ok: true, text: wa, opens });
  });

  test('strips spaces, dashes, brackets and a leading + or 00', () => {
    assert.equal(okText('whatsapp', { phone: '+91-98765-43210' }), wa);
    assert.equal(okText('whatsapp', { phone: '(+91) 98765 43210' }), wa);
    assert.equal(okText('whatsapp', { phone: '0091 98765 43210' }), wa);
  });

  test('11 digits starting with 0 then a mobile drops the 0 and gets 91', () => {
    assert.equal(okText('whatsapp', { phone: '098765 43210' }), wa);
    assert.equal(okText('whatsapp', { phone: '09876543210' }), wa);
  });

  test('12 digits with the country code are accepted as is', () => {
    assert.equal(okText('whatsapp', { phone: '919876543210' }), wa);
  });

  test('other numbers of 8 to 15 digits are accepted as is', () => {
    assert.equal(okText('whatsapp', { phone: '22334455' }), 'https://wa.me/22334455');
    assert.equal(okText('whatsapp', { phone: '+1 415 555 0100' }), 'https://wa.me/14155550100');
  });

  test('too short, too long, letters and empty are errors', () => {
    assert.ok(errorsOf('whatsapp', { phone: '1234567' }).phone);
    assert.ok(errorsOf('whatsapp', { phone: '1234567890123456' }).phone);
    assert.match(errorsOf('whatsapp', { phone: '98765abc10' }).phone, /digits/);
    assert.match(errorsOf('whatsapp', {}).phone, /Enter the WhatsApp number/);
  });

  test('a message is added as encoded ?text= and Hindi round-trips', () => {
    const msg = 'नमस्ते, ऑर्डर देना है? 2 चाय & समोसा';
    const r = buildPayload('whatsapp', { phone: '98765 43210', text: `  ${msg}  ` });
    assert.equal(r.ok, true);
    assert.ok(r.text.startsWith(`${wa}?text=`));
    assert.equal(new URL(r.text).searchParams.get('text'), msg);
    assert.match(r.opens, /with your message filled in/);
  });

  test('no message means no ?text= parameter', () => {
    assert.equal(okText('whatsapp', { phone: '98765 43210', text: '   ' }), wa);
  });
});

describe('wifi', () => {
  test('WPA network uses the WIFI: format and the opens sentence', () => {
    assert.deepEqual(
      buildPayload('wifi', { ssid: 'Cafe', security: 'WPA', password: 'chai1234' }),
      { ok: true, text: 'WIFI:T:WPA;S:Cafe;P:chai1234;;', opens: 'Joins the Wi-Fi network Cafe' },
    );
  });

  test('no-password network omits P and ignores any password typed', () => {
    assert.deepEqual(
      buildPayload('wifi', { ssid: 'Cafe', security: 'nopass', password: 'ignored' }),
      { ok: true, text: 'WIFI:T:nopass;S:Cafe;;', opens: 'Joins the Wi-Fi network Cafe' },
    );
  });

  test('escapes backslash, semicolon, comma, colon and double quote once', () => {
    assert.equal(
      okText('wifi', { ssid: 'A;B,C:D"E\\F', security: 'WPA', password: 'pa;ss,wo:rd"x\\y' }),
      'WIFI:T:WPA;S:A\\;B\\,C\\:D\\"E\\\\F;P:pa\\;ss\\,wo\\:rd\\"x\\\\y;;',
    );
    assert.equal(okText('wifi', { ssid: 'a:b', security: 'nopass' }), 'WIFI:T:nopass;S:a\\:b;;');
  });

  test('WPA password must be 8 to 63 characters', () => {
    assert.ok(errorsOf('wifi', { ssid: 'C', security: 'WPA', password: '1234567' }).password);
    assert.ok(okText('wifi', { ssid: 'C', security: 'WPA', password: '12345678' }));
    assert.ok(okText('wifi', { ssid: 'C', security: 'WPA', password: 'x'.repeat(63) }));
    assert.ok(errorsOf('wifi', { ssid: 'C', security: 'WPA', password: 'x'.repeat(64) }).password);
    assert.match(errorsOf('wifi', { ssid: 'C', security: 'WPA' }).password, /Enter the Wi-Fi password/);
  });

  test('password is not trimmed: leading and trailing spaces are kept', () => {
    assert.equal(
      okText('wifi', { ssid: 'C', security: 'WPA', password: '  pass word  ' }),
      'WIFI:T:WPA;S:C;P:  pass word  ;;',
    );
  });

  test('ssid is trimmed, Hindi network names work, and empty ssid is an error', () => {
    assert.equal(okText('wifi', { ssid: '  चाय घर  ', security: 'nopass' }), 'WIFI:T:nopass;S:चाय घर;;');
    assert.match(errorsOf('wifi', { ssid: '  ', security: 'nopass' }).ssid, /Enter the Wi-Fi network name/);
  });

  test('a Hindi password of 8 or more characters is accepted', () => {
    assert.equal(
      okText('wifi', { ssid: 'C', security: 'WPA', password: 'चायपानी123' }),
      'WIFI:T:WPA;S:C;P:चायपानी123;;',
    );
  });

  test('an unknown security value is an error; a missing one defaults to WPA', () => {
    assert.match(errorsOf('wifi', { ssid: 'C', security: 'WEP', password: '12345678' }).security, /Choose/);
    assert.equal(okText('wifi', { ssid: 'C', password: '12345678' }), 'WIFI:T:WPA;S:C;P:12345678;;');
  });
});
