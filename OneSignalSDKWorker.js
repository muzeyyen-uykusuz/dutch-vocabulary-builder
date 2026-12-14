// Only used when phone notifications are switched on (ONESIGNAL_APP_ID in index.html).
// OneSignal's own worker, kept in this folder so it doesn't clash with sw.js (offline support).
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
