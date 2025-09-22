export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)) },
}

export const keys = {
  profile: 'qt_profile',
  schedule: 'qt_schedule',
  records: 'qt_records',
  favorites: 'qt_favs',
  srQueue: 'qt_sr_queue',
  notices: 'qt_notices',
  password: 'qt_pwd',
  subscription: 'qt_sub',
}
