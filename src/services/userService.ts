export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  registeredAt: string;
  promptsUsed: number;
  promptLimit: number; // default 4 for free
  plan: 'free' | 'pro' | 'premium' | 'hacker' | 'supreme';
  planStatus: 'active' | 'pending' | 'expired' | 'rejected';
  planExpiresAt?: string; // ISO date string or 'Lifetime Access'
  requestedPlan?: 'pro' | 'premium' | 'hacker' | 'supreme';
  paymentRef?: string; // UTR / Txn Ref
  status: 'active' | 'banned';
  isAdmin?: boolean;
  hasReviewed?: boolean;
}

const STORAGE_KEY = 'promptx_registered_users';

const INITIAL_USERS: UserProfile[] = [
  {
    id: 'usr_admin',
    name: 'Arnesh Datta (Admin)',
    email: 'dattaarnesh@gmail.com',
    phone: '+91 9831272230',
    registeredAt: '2026-08-01',
    promptsUsed: 0,
    promptLimit: 99999,
    plan: 'supreme',
    planStatus: 'active',
    planExpiresAt: 'Lifetime Access',
    status: 'active',
    isAdmin: true,
  },
];

export const loadUsers = (): UserProfile[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: UserProfile[] = JSON.parse(raw);
      return checkAndExpireUserPlans(parsed);
    }
  } catch (e) {
    console.error('Failed to load users from storage', e);
  }
  return checkAndExpireUserPlans(INITIAL_USERS);
};

export const saveUsers = (users: UserProfile[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save users to storage', e);
  }
};

// Auto check and expire plans if expiration date has passed
export const checkAndExpireUserPlans = (usersList: UserProfile[]): UserProfile[] => {
  const todayStr = new Date().toISOString().split('T')[0];
  let changed = false;

  const updatedUsers = usersList.map((u) => {
    if (
      u.planStatus === 'active' &&
      u.plan !== 'free' &&
      u.planExpiresAt &&
      u.planExpiresAt !== 'Lifetime Access' &&
      u.planExpiresAt < todayStr
    ) {
      changed = true;
      return {
        ...u,
        plan: 'free' as const,
        planStatus: 'expired' as const,
        promptLimit: 4,
      };
    }
    return u;
  });

  if (changed) {
    saveUsers(updatedUsers);
  }
  return updatedUsers;
};

export const updateUserProfile = (
  email: string,
  updates: { name?: string; phone?: string }
): UserProfile | null => {
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (user) {
    if (updates.name !== undefined) user.name = updates.name;
    if (updates.phone !== undefined) user.phone = updates.phone;
    saveUsers(users);
    return user;
  }
  return null;
};

export const registerOrLoginUser = (
  email: string,
  name?: string,
  phone?: string
): UserProfile => {
  const users = loadUsers();
  let existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!existing) {
    const isAdmin = email.toLowerCase() === 'dattaarnesh@gmail.com';
    existing = {
      id: `usr_${Date.now()}`,
      name: name || (isAdmin ? 'Arnesh Datta (Admin)' : email.split('@')[0]),
      email: email,
      phone: phone || '+91 9831272230',
      registeredAt: new Date().toISOString().split('T')[0],
      promptsUsed: 0,
      promptLimit: isAdmin ? 99999 : 4,
      plan: isAdmin ? 'supreme' : 'free',
      planStatus: 'active',
      planExpiresAt: isAdmin ? 'Lifetime Access' : undefined,
      status: 'active',
      isAdmin: isAdmin,
    };
    users.push(existing);
    saveUsers(users);
  } else {
    if (email.toLowerCase() === 'dattaarnesh@gmail.com') {
      existing.isAdmin = true;
      existing.plan = 'supreme';
    }
    if (phone) {
      existing.phone = phone;
    }
    saveUsers(users);
  }

  return existing;
};

export const incrementUserPromptCount = (email: string): { user: UserProfile; promptLimitReached: boolean; triggerReview: boolean } => {
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return {
      user: {
        id: 'guest',
        name: 'Guest',
        email,
        registeredAt: '',
        promptsUsed: 1,
        promptLimit: 4,
        plan: 'free',
        planStatus: 'active',
        status: 'active',
      },
      promptLimitReached: false,
      triggerReview: false,
    };
  }

  // Check if free user reached limit
  if (!user.isAdmin && user.plan === 'free' && user.promptsUsed >= user.promptLimit) {
    return { user, promptLimitReached: true, triggerReview: false };
  }

  user.promptsUsed += 1;
  const triggerReview = user.promptsUsed === 3 && !user.hasReviewed;

  saveUsers(users);
  return { user, promptLimitReached: false, triggerReview };
};

export const setUserHasReviewed = (email: string): UserProfile | null => {
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (user) {
    user.hasReviewed = true;
    saveUsers(users);
    return user;
  }
  return null;
};

export const submitPaymentRequest = (
  email: string,
  requestedPlan: 'pro' | 'premium' | 'hacker' | 'supreme',
  utrRef: string
): UserProfile | null => {
  const users = loadUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;

  user.requestedPlan = requestedPlan;
  user.paymentRef = utrRef;
  user.planStatus = 'pending';
  saveUsers(users);
  return user;
};

export const approveUserPlan = (
  userId: string,
  duration: '1week' | '1month' | '1year' | 'lifetime'
): UserProfile[] => {
  const users = loadUsers();
  const target = users.find((u) => u.id === userId);
  if (target) {
    const now = new Date();
    let expires = new Date();

    if (duration === '1week') {
      expires.setDate(now.getDate() + 7);
      target.plan = 'pro';
      target.planExpiresAt = expires.toISOString().split('T')[0];
    } else if (duration === '1month') {
      expires.setMonth(now.getMonth() + 1);
      target.plan = 'premium';
      target.planExpiresAt = expires.toISOString().split('T')[0];
    } else if (duration === '1year') {
      expires.setFullYear(now.getFullYear() + 1);
      target.plan = 'hacker';
      target.planExpiresAt = expires.toISOString().split('T')[0];
    } else if (duration === 'lifetime') {
      target.plan = 'supreme';
      target.planExpiresAt = 'Lifetime Access';
    }

    target.planStatus = 'active';
    target.promptLimit = 99999; // Unlimited prompts
    saveUsers(users);
  }
  return users;
};

export const rejectUserPayment = (userId: string): UserProfile[] => {
  const users = loadUsers();
  const target = users.find((u) => u.id === userId);
  if (target) {
    target.planStatus = 'rejected';
    saveUsers(users);
  }
  return users;
};

export const toggleBanUser = (userId: string): UserProfile[] => {
  const users = loadUsers();
  const target = users.find((u) => u.id === userId);
  if (target) {
    target.status = target.status === 'banned' ? 'active' : 'banned';
    saveUsers(users);
  }
  return users;
};
