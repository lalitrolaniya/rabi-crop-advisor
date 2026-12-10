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
const USAGE_SHEET = 'Usage';                // one row per day, district and crop: how many phones opened the app
const GALLERY_NAME = 'Rabi app photo gallery';   // photos put in its two folders show in the app
const GALLERY_KINDS = { weed: 'खरपतवार', pest: 'कीट-रोग' };
const MAX_VISITS_PER_HOUR = 3000;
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
  usage_();
  gallery_();
  notify_(new Date(), {
    kind: 'जाँच', crop: '', district: '', name: '', village: '', mobile: '', photos: [], voice: '', blobs: [],
    text: 'ईमेल सूचना चालू हो गई है। अब किसान का हर नया संदेश इसी तरह ईमेल से आएगा।'
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (!d || d.app !== 'rabi') return out_({ ok: false, error: 'bad request' });
    if (d.type === 'visit') return out_({ ok: visit_(d) });
    if (tooMany_('n', MAX_PER_HOUR)) return out_({ ok: false, error: 'busy' });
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
    sheet_().appendRow([now, row.kind, row.crop, row.text, links.join('\n'), row.name, row.village, row.district, row.mobile, voice, 'New']);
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
function doGet(e) {
  if (e && e.parameter && e.parameter.list === 'photos') return out_({ ok: true, photos: photos_() });
  return out_({ ok: true, info: 'Rabi Crop Advisor: farmer message endpoint' });
}

/** Counts one opening of the app for today, by district and crop. No personal detail is received or kept. */
function visit_(d) {
  if (tooMany_('v', MAX_VISITS_PER_HOUR)) return false;
  const sh = usage_();
  const day = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  const dist = clean_(d.district, 40) || '-', crop = clean_(d.crop, 40) || '-';
  const last = sh.getLastRow();
  const from = Math.max(2, last - 799);
  const rows = last >= from ? sh.getRange(from, 1, last - from + 1, 4).getDisplayValues() : [];
  for (let i = rows.length - 1; i >= 0; i--) {
    if (rows[i][0] === day && rows[i][1] === dist && rows[i][2] === crop) {
      sh.getRange(from + i, 4).setValue(Number(rows[i][3] || 0) + 1);
      return true;
    }
  }
  sh.appendRow([day, dist, crop, 1]);
  return true;
}

function usage_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(USAGE_SHEET);
  if (!sh) {
    sh = ss.insertSheet(USAGE_SHEET);
    sh.appendRow(['Date', 'District', 'Crop', 'Opens']);
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('@');
  }
  return sh;
}

/** The gallery folder with one folder for weed photos and one for insect and disease photos. */
function gallery_() {
  const props = PropertiesService.getScriptProperties();
  let root = null;
  const id = props.getProperty('galleryId');
  if (id) { try { root = DriveApp.getFolderById(id); } catch (x) {} }
  if (!root) { root = DriveApp.createFolder(GALLERY_NAME); props.setProperty('galleryId', root.getId()); }
  const out = {};
  Object.keys(GALLERY_KINDS).forEach(function (k) {
    const it = root.getFoldersByName(GALLERY_KINDS[k]);
    out[k] = it.hasNext() ? it.next() : root.createFolder(GALLERY_KINDS[k]);
  });
  return out;
}

/**
 * The photos in the gallery folders, for the app: kind, name (the file name without its ending) and file id.
 * Each photo is made viewable by anyone with its link, because the app shows it to every farmer.
 */
function photos_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('photos');
  if (hit) return JSON.parse(hit);
  const list = [];
  const folders = gallery_();
  Object.keys(folders).forEach(function (k) {
    const files = folders[k].getFiles();
    while (files.hasNext() && list.length < 300) {
      const f = files.next();
      if (String(f.getMimeType()).indexOf('image/') !== 0) continue;
      try {
        if (f.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK) f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (x) { continue; }
      list.push({ k: k, n: f.getName().replace(/\.[A-Za-z0-9]{2,5}$/, '').trim().slice(0, 80), id: f.getId() });
    }
  });
  list.sort(function (a, b) { return a.n < b.n ? -1 : a.n > b.n ? 1 : 0; });
  const json = JSON.stringify(list);
  if (json.length < 90000) cache.put('photos', json, 600);
  return list;
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Time', 'Type', 'Crop', 'Problem or suggestion', 'Photos', 'Name', 'Village and tehsil', 'District', 'Mobile', 'Voice']);
    sh.setFrozenRows(1);
  }
  if (!sh.getRange(1, 11).getValue()) {   // reply tracking: you fill these three columns
    sh.getRange(1, 11, 1, 3).setValues([['Status', 'Reply given', 'Replied on']]);
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(['New', 'Answered', 'No reply needed'], true).setAllowInvalid(true).build();
    sh.getRange('K2:K').setDataValidation(rule);
    if (sh.getLastRow() > 1) sh.getRange(2, 11, sh.getLastRow() - 1, 1).setValue('New');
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

function tooMany_(prefix, max) {
  const cache = CacheService.getScriptCache();
  const key = prefix + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMddHH');
  const n = Number(cache.get(key) || 0);
  if (n >= max) return true;
  cache.put(key, String(n + 1), 3700);
  return false;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
