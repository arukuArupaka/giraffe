export const API_ENDPOINTS = {
  // 認証
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },

  // ユーザー
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    STATS: '/user/stats',
  },

  // 課題
  ASSIGNMENTS: {
    LIST: '/assignments',
    CREATE: '/assignments',
    UPDATE: (id: string) => `/assignments/${id}`,
    DELETE: (id: string) => `/assignments/${id}`,
    SUBMIT: (id: string) => `/assignments/${id}/submit`,
    STATS: '/assignments/stats',
  },

  // 友達
  FRIENDS: {
    LIST: '/friends',
    REQUESTS: '/friends/requests',
    SEND_REQUEST: '/friends/requests',
    ACCEPT_REQUEST: (id: string) => `/friends/requests/${id}/accept`,
    REJECT_REQUEST: (id: string) => `/friends/requests/${id}/reject`,
    REMOVE: (id: string) => `/friends/${id}`,
  },

  // グループ
  GROUPS: {
    LIST: '/groups',
    CREATE: '/groups',
    UPDATE: (id: string) => `/groups/${id}`,
    DELETE: (id: string) => `/groups/${id}`,
    JOIN: (id: string) => `/groups/${id}/join`,
    LEAVE: (id: string) => `/groups/${id}/leave`,
    MEMBERS: (id: string) => `/groups/${id}/members`,
  },

  // メッセージ
  MESSAGES: {
    LIST: '/messages',
    SEND: '/messages',
    MARK_READ: (id: string) => `/messages/${id}/read`,
    CHAT_ROOMS: '/messages/rooms',
  },

  // ランキング
  RANKING: {
    CURRENT_SEMESTER: '/ranking/current',
    HISTORY: '/ranking/history',
    USER_RANK: '/ranking/user',
  },

  // 通知
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
  },

  // 実績
  ACHIEVEMENTS: {
    LIST: '/achievements',
    UNLOCK: (id: string) => `/achievements/${id}/unlock`,
  },
} as const;

