import { useEffect, useState, useCallback } from 'react';
import { ATHLETE_PROFILE } from '../data';
import { AppView, UserProfile } from '../types';

const STORAGE_KEY = 'khelos.user.v1';
const VIEW_KEY = 'khelos.view.v1';

function genId(): string {
  return 'KOS-2026-' + Math.floor(1000 + Math.random() * 9000).toString();
}

function readStoredUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function readStoredView(): AppView {
  try {
    const raw = localStorage.getItem(VIEW_KEY);
    if (!raw) return 'landing';
    return raw as AppView;
  } catch {
    return 'landing';
  }
}

function persistUser(user: UserProfile | null) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* no-op */
  }
}

function persistView(view: AppView) {
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    /* no-op */
  }
}

export function useKhelOSUser() {
  const [user, setUser] = useState<UserProfile | null>(() => readStoredUser());
  const [view, setViewState] = useState<AppView>(() => readStoredView());

  useEffect(() => {
    persistUser(user);
  }, [user]);

  useEffect(() => {
    persistView(view);
  }, [view]);

  const setView = useCallback((next: AppView) => {
    setViewState(next);
  }, []);

  const createBlankUser = useCallback((email: string, role: UserProfile['role'], fullName: string) => {
    const blank: UserProfile = {
      ...ATHLETE_PROFILE,
      id: genId(),
      name: fullName || 'New Athlete',
      email,
      role,
      isOnboarded: false,
      createdAt: new Date().toISOString()
    };
    setUser(blank);
    setView('profile-setup');
    return blank;
  }, []);

  const loginExistingUser = useCallback(
    (email: string) => {
      const stored = readStoredUser();
      if (stored && stored.email === email) {
        setUser(stored);
        setView(stored.isOnboarded ? 'dashboard' : 'profile-setup');
        return stored;
      }
      return null;
    },
    []
  );

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const completeOnboarding = useCallback(() => {
    setUser((prev) => (prev ? { ...prev, isOnboarded: true } : prev));
    setView('dashboard');
  }, [setView]);

  const logout = useCallback(() => {
    setUser(null);
    setView('landing');
  }, [setView]);

  const exploreAsDemo = useCallback(() => {
    const demo: UserProfile = {
      ...ATHLETE_PROFILE,
      email: 'vishal.sprint@khelos.in',
      role: 'Athlete',
      isOnboarded: true,
      createdAt: new Date().toISOString(),
      primaryDiscipline: '100m Sprint',
      trainingYears: 5,
      weeklyTrainingHours: 18,
      heightCm: 176,
      weightKg: 68,
      bloodGroup: 'O+',
      city: 'Meerut',
      state: 'Uttar Pradesh',
      academy: 'Meerut High Performance Athletics Club',
      coachName: 'Rahul Verma',
      bestEvent: '100m Sprint',
      currentPBs: [
        { event: '100m', time: '10.45s', date: '2025-10-12' },
        { event: '200m', time: '21.78s', date: '2025-09-04' }
      ],
      goals: ['Podium', 'Scholarship', 'National Team'],
      instagram: 'vishal_sprint',
      twitter: 'vishalsprint_u17',
      strava: 'strava.com/athletes/vishal-saraswat'
    };
    setUser(demo);
    setView('dashboard');
  }, [setView]);

  return {
    user,
    view,
    setView,
    createBlankUser,
    loginExistingUser,
    updateUser,
    completeOnboarding,
    logout,
    exploreAsDemo
  };
}
