import { useCallback, useEffect, useState } from 'react';
import {
  deleteAvatar as deleteAvatarApi,
  getProfile,
  updateProfile,
  uploadAvatar as uploadAvatarApi,
} from '../services/profileService';
import { extractErrorMessage } from '../services/apiClient';

const PROFILE_UPDATED_EVENT = 'vidya:profile-updated';

function broadcastProfileUpdate(nextProfile) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(PROFILE_UPDATED_EVENT, { detail: nextProfile })
    );
  }
}

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onProfileUpdated = (event) => {
      if (event?.detail) {
        setProfile(event.detail);
      }
    };
    window.addEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
    return () => {
      window.removeEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
    };
  }, []);

  const save = useCallback(async (payload) => {
    const updated = await updateProfile(payload);
    setProfile(updated);
    broadcastProfileUpdate(updated);
    return updated;
  }, []);

  const uploadAvatar = useCallback(async (file) => {
    const res = await uploadAvatarApi(file);
    const nextUrl = res?.avatarUrl ?? null;
    setProfile((prev) => {
      const next = prev ? { ...prev, avatarUrl: nextUrl } : { avatarUrl: nextUrl };
      broadcastProfileUpdate(next);
      return next;
    });
    return nextUrl;
  }, []);

  const removeAvatar = useCallback(async () => {
    await deleteAvatarApi();
    setProfile((prev) => {
      const next = prev ? { ...prev, avatarUrl: null } : { avatarUrl: null };
      broadcastProfileUpdate(next);
      return next;
    });
  }, []);

  return {
    profile,
    loading,
    error,
    refresh,
    save,
    uploadAvatar,
    removeAvatar,
    setProfile,
  };
}
