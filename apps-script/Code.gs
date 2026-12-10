/**
 * Rabi Crop Advisor (रबी फसल सलाहकार): farmer problems and suggestions.
 *
 * The app posts the farmer's message here. This script saves the photos and
 * the voice recording in a Drive folder, adds one row to the sheet
 * "Farmer messages" of this spreadsheet, and emails the owner of the sheet so that
 * a new message is noticed at once. Setup steps are in the README of the app repository.
 */
const SHEET_NAME = 'Farmer messages';
const FOLDER_NAME = 'Rabi app farmer photos';
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;   // one photo, after the app has shrunk it
const MAX_AUDIO_BYTES = 4 * 1024 * 1024;   // one voice recording of up to 2 minutes
const MAX_PER_HOUR = 120;                  // stops a flood of junk from filling the sheet
const NOTIFY_ALSO = '';                    // optional: more email addresses to be told of each message, separated by commas
const MAX_MAILS_PER_DAY = 60;              // after this many mails in one day the sheet still fills, but no more mail is sent that day
// How each recording format is stored. Phone browsers record WebM or MP4; WebM is saved as a video type so Drive can play it.
const AUDIO_TYPES = {
  'webm': { mime: 'video/webm', ext: 'webm' }, 'ogg': { mime: 'audio/ogg', ext: 'ogg' },
  'mp4': { mime: 'audio/mp4', ext: 'm4a' }, 'x-m4a': { mime: 'audio/mp4', ext: 'm4a' },
  'aac': { mime: 'audio/aac', ext: 'aac' }, 'mpeg': { mime: 'audio/mpeg', ext: 'mp3' }, 'wav': { mime: 'audio/wav', ext: 'wav' }
};

/**
 * Run this once from the editor, and again whenever this code is replaced.
 * It asks for permission, makes the sheet and the folder, and sends one test email.
 */
function setup() {
  sheet_();
  folder_();
  notify_(new Date(), {
    kind: 'जाँच', crop: '', district: '', name: '', village: '', mobile: '', photos: [], voice: '', blobs: [],
    text: 'ईमेल सूचना चालू हो गई है। अब किसान का हर नया संदेश इसी तरह ईमेल से आएगा।'
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (tooMany_()) return out_({ ok: false, error: 'busy' });
    const d = JSON.parse(e.postData.contents);
    if (!d || d.app !== 'rabi') return out_({ ok: false, error: 'bad request' });
    const text = clean_(d.text, 1500);
    const photos = Array.isArray(d.photos) ? d.photos.slice(0, MAX_PHOTOS) : [];
    const am = /^data:audio\/(webm|ogg|mp4|x-m4a|aac|mpeg|wav)(?:;[\w=.,\-" ]+)*;base64,([A-Za-z0-9+\/=]+)$/.exec(String(d.audio || ''));
    if (!text && !photos.length && !am) return out_({ ok: false, error: 'empty' });

    const now = new Date();
    const stamp = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyyMMdd_HHmmss');
    const links = [];
    const blobs = [];
    const folder = (photos.length || am) ? folder_() : null;
    photos.forEach(function (p, i) {
      const m = /^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(p));
      if (!m) return;
      const bytes = Utilities.base64Decode(m[1]);
      if (bytes.length > MAX_PHOTO_BYTES) return;
      const name = 'farmer_' + stamp + '_' + (i + 1) + '.jpg';
      const blob = Utilities.newBlob(bytes, 'image/jpeg', name);
      links.push(folder.createFile(blob).getUrl());
      blobs.push(blob);
    });

    let voice = '';
    if (am) {
      const bytes = Utilities.base64Decode(am[2]);
      if (bytes.length <= MAX_AUDIO_BYTES) {
        const kind = AUDIO_TYPES[am[1]];
        voice = folder.createFile(Utilities.newBlob(bytes, kind.mime, 'farmer_' + stamp + '_voice.' + kind.ext)).getUrl();
      }
    }

    const row = {
      kind: clean_(d.kind, 40), crop: clean_(d.crop, 40), text: text, photos: links, voice: voice, blobs: blobs,
      name: clean_(d.name, 60), village: clean_(d.village, 80), district: clean_(d.district, 40), mobile: clean_(d.mobile, 14)
    };
    sheet_().appendRow([now, row.kind, row.crop, row.text, links.join('\n'), row.name, row.village, row.district, row.mobile, voice]);
    notify_(now, row);
    return out_({ ok: true, photos: links.length, audio: !!voice });
  } catch (err) {
    return out_({ ok: false, error: 'error' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/**
 * Emails the owner of this sheet (and NOTIFY_ALSO) about one new message, with the photos attached.
 * The message is already saved in the sheet before this runs, and a mail problem never undoes that.
 */
function notify_(now, r) {
  try {
    const props = PropertiesService.getScriptProperties();
    const day = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyyMMdd');
    let n = props.getProperty('mailDay') === day ? Number(props.getProperty('mailCount') || 0) : 0;
    if (n >= MAX_MAILS_PER_DAY || MailApp.getRemainingDailyQuota() < 2) return false;
    n++;
    props.setProperties({ mailDay: day, mailCount: String(n) });

    const to = [Session.getEffectiveUser().getEmail()].concat(NOTIFY_ALSO.split(','))
      .map(function (a) { return a.trim(); }).filter(function (a) { return a; }).join(',');
    const one = function (v) { return String(v || '').replace(/\s+/g, ' ').trim(); };
    const subject = ['रबी ऐप: ' + (one(r.kind) || 'नया संदेश'), one(r.crop), one(r.district)].filter(function (a) { return a; }).join(' · ');
    const when = Utilities.formatDate(now, 'Asia/Kolkata', 'dd-MM-yyyy HH:mm');
    const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
    const phone = /^[6-9]\d{9}$/.test(r.mobile) ? r.mobile : '';
    const facts = [['समय', when], ['प्रकार', r.kind], ['फसल', r.crop], ['संदेश', r.text], ['नाम', r.name],
      ['गाँव और तहसील', r.village], ['जिला', r.district], ['मोबाइल', r.mobile]].filter(function (f) { return f[1]; });
    const last = n === MAX_MAILS_PER_DAY ? 'आज की ईमेल सीमा (' + MAX_MAILS_PER_DAY + ') पूरी हो गई है। आज के बाकी संदेश शीट में देखें।' : '';

    const text = ['रबी फसल सलाहकार ऐप से नया संदेश', '']
      .concat(facts.map(function (f) { return f[0] + ': ' + f[1]; }))
      .concat(r.photos.map(function (u, i) { return 'फोटो ' + (i + 1) + ': ' + u; }))
      .concat(r.voice ? ['आवाज: ' + r.voice] : [])
      .concat(phone ? ['WhatsApp पर जवाब: https://wa.me/91' + phone] : [])
      .concat(['', 'सभी संदेश: ' + sheetUrl], last ? ['', last] : []);

    const link = function (u, label) { return '<a href="' + esc_(u) + '">' + esc_(label) + '</a>'; };
    const html = '<div style="font-family:sans-serif;font-size:15px;line-height:1.5;color:#1b2a1f">'
      + '<p style="margin:0 0 10px"><b>रबी फसल सलाहकार ऐप से नया संदेश</b></p>'
      + '<table cellpadding="4" style="border-collapse:collapse">'
      + facts.map(function (f) {
        return '<tr><td style="vertical-align:top;color:#5b6b60;white-space:nowrap">' + esc_(f[0]) + '</td><td>' + esc_(f[1]).replace(/\n/g, '<br>') + '</td></tr>';
      }).join('')
      + '</table><p style="margin:10px 0 0">'
      + r.photos.map(function (u, i) { return link(u, 'फोटो ' + (i + 1)); })
        .concat(r.voice ? [link(r.voice, 'आवाज सुनें')] : [])
        .concat(phone ? [link('https://wa.me/91' + phone, 'WhatsApp पर जवाब दें'), link('tel:+91' + phone, 'कॉल करें')] : [])
        .concat([link(sheetUrl, 'सभी संदेश (शीट)')]).join(' &nbsp;|&nbsp; ')
      + '</p>' + (last ? '<p style="color:#8a5a00">' + esc_(last) + '</p>' : '') + '</div>';

    MailApp.sendEmail({ to: to, subject: subject, body: text.join('\n'), htmlBody: html, name: 'रबी फसल सलाहकार', attachments: r.blobs || [] });
    return true;
  } catch (err) {
    return false;
  }
}

function esc_(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Opening the web app address in a browser shows this, as a quick check that it is live. */
function doGet() {
  return out_({ ok: true, info: 'Rabi Crop Advisor: farmer message endpoint' });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Time', 'Type', 'Crop', 'Problem or suggestion', 'Photos', 'Name', 'Village and tehsil', 'District', 'Mobile', 'Voice']);
    sh.setFrozenRows(1);
  }
  if (!sh.getRange(1, 10).getValue()) sh.getRange(1, 10).setValue('Voice');   // sheets made before voice was added
  return sh;
}

function folder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('folderId');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (x) {}
  }
  const folder = DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('folderId', folder.getId());
  return folder;
}

/** Text only, cut to a limit. A leading = + - @ is neutralised so the sheet never reads it as a formula. */
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function tooMany_() {
  const cache = CacheService.getScriptCache();
  const key = 'n' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMddHH');
  const n = Number(cache.get(key) || 0);
  if (n >= MAX_PER_HOUR) return true;
  cache.put(key, String(n + 1), 3700);
  return false;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
