/**
 * Rabi Crop Advisor (रबी फसल सलाहकार): farmer problems and suggestions.
 *
 * The app posts the farmer's message here. This script saves the photos and
 * the voice recording in a Drive folder and adds one row to the sheet
 * "Farmer messages" of this spreadsheet. Setup steps are in the README of the app repository.
 */
const SHEET_NAME = 'Farmer messages';
const FOLDER_NAME = 'Rabi app farmer photos';
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;   // one photo, after the app has shrunk it
const MAX_AUDIO_BYTES = 4 * 1024 * 1024;   // one voice recording of up to 2 minutes
const MAX_PER_HOUR = 120;                  // stops a flood of junk from filling the sheet
// How each recording format is stored. Phone browsers record WebM or MP4; WebM is saved as a video type so Drive can play it.
const AUDIO_TYPES = {
  'webm': { mime: 'video/webm', ext: 'webm' }, 'ogg': { mime: 'audio/ogg', ext: 'ogg' },
  'mp4': { mime: 'audio/mp4', ext: 'm4a' }, 'x-m4a': { mime: 'audio/mp4', ext: 'm4a' },
  'aac': { mime: 'audio/aac', ext: 'aac' }, 'mpeg': { mime: 'audio/mpeg', ext: 'mp3' }, 'wav': { mime: 'audio/wav', ext: 'wav' }
};

/** Run this once from the editor. It asks for permission and makes the sheet and the folder. */
function setup() {
  sheet_();
  folder_();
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
    const folder = (photos.length || am) ? folder_() : null;
    photos.forEach(function (p, i) {
      const m = /^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(p));
      if (!m) return;
      const bytes = Utilities.base64Decode(m[1]);
      if (bytes.length > MAX_PHOTO_BYTES) return;
      const name = 'farmer_' + stamp + '_' + (i + 1) + '.jpg';
      links.push(folder.createFile(Utilities.newBlob(bytes, 'image/jpeg', name)).getUrl());
    });

    let voice = '';
    if (am) {
      const bytes = Utilities.base64Decode(am[2]);
      if (bytes.length <= MAX_AUDIO_BYTES) {
        const kind = AUDIO_TYPES[am[1]];
        voice = folder.createFile(Utilities.newBlob(bytes, kind.mime, 'farmer_' + stamp + '_voice.' + kind.ext)).getUrl();
      }
    }

    sheet_().appendRow([
      now, clean_(d.kind, 40), clean_(d.crop, 40), text, links.join('\n'),
      clean_(d.name, 60), clean_(d.village, 80), clean_(d.district, 40), clean_(d.mobile, 14), voice
    ]);
    return out_({ ok: true, photos: links.length, audio: !!voice });
  } catch (err) {
    return out_({ ok: false, error: 'error' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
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
