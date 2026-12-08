import React, { useEffect, useState } from 'react';
import { Sun, Moon, Type, Volume2, ShieldCheck, Check, Sliders, Sparkles, Globe, Bell } from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { updateSettings } from '../services/profileService';
import { extractErrorMessage } from '../services/apiClient';
import styles from './SettingsPage.css';

export const SettingsPage = () => {
  const { profile, refresh } = useProfile();
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState('en');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('@vidya_web_settings');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.fontSize) setFontSize(parsed.fontSize);
        if (typeof parsed.soundEnabled === 'boolean') setSoundEnabled(parsed.soundEnabled);
      }
    } catch {
      // ignore invalid stored settings
    }
  }, []);

  useEffect(() => {
    if (!profile) return;
    if (profile.language === 'en' || profile.language === 'te') {
      setLanguage(profile.language);
    }
    if (typeof profile.notificationsEnabled === 'boolean') {
      setNotificationsEnabled(profile.notificationsEnabled);
    }
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    setErrorMessage('');
    try {
      localStorage.setItem(
        '@vidya_web_settings',
        JSON.stringify({ theme, fontSize, soundEnabled })
      );
      await updateSettings({ language, notificationsEnabled });
      await refresh();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err, 'Could not save settings.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* ================= HERO BANNER (Matches Dashboard) ================= */}
      <section className={styles.welcomeBanner}>
        <div className={styles.welcomeContent}>
          <div className={styles.welcomePillRow}>
            <div className={styles.welcomePill}>
              <Sliders size={15} />
              <span>Portal Preferences</span>
            </div>
            <div className={styles.welcomePillNeutral}>
              <Sparkles size={14} />
              <span>Study Comfort</span>
            </div>
          </div>

          <h1 className={styles.welcomeTitle}>
            Reading & App <span className={styles.welcomeTitlePrimary}>Preferences</span>
          </h1>

          <p className={styles.welcomeSubtitle}>
            Customize your textbook reader interface, adjust typography sizing for comfortable long-session
            reading, and manage study chimes and accessibility preferences.
          </p>
        </div>
      </section>

      {/* ================= SETTINGS CARD ================= */}
      <div className={styles.card}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTitleGroup}>
            <h2 className={styles.sectionTitle}>Reading & Appearance</h2>
            <p className={styles.sectionSubtitle}>
              Changes apply instantly across your textbook chapters and reader views
            </p>
          </div>
        </div>

        {/* Theme */}
        <div className={styles.settingGroup}>
          <label className={styles.settingLabel}>Visual Theme</label>
          <div className={styles.twoColGrid}>
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`${styles.toggleBtn} ${theme === 'light' ? styles.toggleBtnActive : ''}`}
            >
              <Sun size={17} />
              <span>Warm Light (Default)</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`${styles.toggleBtn} ${theme === 'dark' ? styles.toggleBtnActive : ''}`}
            >
              <Moon size={17} />
              <span>Dark Study Mode</span>
            </button>
          </div>
        </div>

        {/* Font Size */}
        <div className={styles.settingGroup}>
          <label className={styles.settingLabel}>Textbook Reading Font Scale</label>
          <div className={styles.threeColGrid}>
            {[
              { id: 'small', label: 'Compact (14px)' },
              { id: 'medium', label: 'Standard (16px)' },
              { id: 'large', label: 'Comfort (18px)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFontSize(item.id)}
                className={`${styles.toggleBtn} ${fontSize === item.id ? styles.toggleBtnActive : ''}`}
              >
                <Type size={15} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Language Preference (Synced to DB) */}
        <div className={styles.settingGroup}>
          <label className={styles.settingLabel}>Preferred Portal Language</label>
          <div className={styles.twoColGrid}>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`${styles.toggleBtn} ${language === 'en' ? styles.toggleBtnActive : ''}`}
            >
              <Globe size={17} />
              <span>English (Default)</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('te')}
              className={`${styles.toggleBtn} ${language === 'te' ? styles.toggleBtnActive : ''}`}
            >
              <Globe size={17} />
              <span>Telugu (తెలుగు)</span>
            </button>
          </div>
        </div>

        {/* Notifications Toggle (Synced to DB) */}
        <div className={styles.soundRow}>
          <div className={styles.soundLeft}>
            <div className={styles.soundIconBox}>
              <Bell size={20} />
            </div>
            <div>
              <div className={styles.soundTitle}>Study Notifications & Alerts</div>
              <div className={styles.soundSub}>
                Receive school circulars, assignment updates, and study reminders
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={notificationsEnabled}
            onChange={(e) => setNotificationsEnabled(e.target.checked)}
            className={styles.checkbox}
          />
        </div>

        {/* Sound Toggle */}
        <div className={styles.soundRow}>
          <div className={styles.soundLeft}>
            <div className={styles.soundIconBox}>
              <Volume2 size={20} />
            </div>
            <div>
              <div className={styles.soundTitle}>Completion Audio Feedback</div>
              <div className={styles.soundSub}>
                Play subtle motivational audio chimes when finishing chapter sections
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={soundEnabled}
            onChange={(e) => setSoundEnabled(e.target.checked)}
            className={styles.checkbox}
          />
        </div>

        {errorMessage && (
          <p style={{ color: '#b91c1c', fontSize: 13, margin: 0 }}>{errorMessage}</p>
        )}

        <button
          onClick={handleSave}
          disabled={saving}
          className={styles.primaryBtn}
          style={{ alignSelf: 'flex-start', opacity: saving ? 0.7 : 1 }}
        >
          {saved ? (
            <>
              <Check size={16} />
              <span>Preferences Saved!</span>
            </>
          ) : saving ? (
            <span>Saving...</span>
          ) : (
            <span>Save Preferences</span>
          )}
        </button>
      </div>

      {/* Compliance / Info Card */}
      <div className={styles.complianceCard}>
        <div className={styles.complianceHeader}>
          <div className={styles.complianceIconCircle}>
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className={styles.complianceTitle}>Official State Board Curriculum Compliance</h3>
            <p className={styles.complianceText}>
              Vidya Learning complies with Andhra Pradesh SCERT curriculum guidelines for Classes 6 through 10.
              All digital textbook materials are licensed for state educational usage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
