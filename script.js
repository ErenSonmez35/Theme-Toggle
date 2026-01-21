/**
 * ================================================
 * Theme Toggle Manager - Vanilla JavaScript
 * ================================================
 * 
 * Bu modül, dark/light tema yönetimini sağlar:
 * - Kullanıcı sistem tercihini algılama
 * - LocalStorage ile tema kalıcılığı
 * - Smooth tema geçişleri
 * - Accessibility desteği
 */

(function() {
    'use strict';

    // ================================
    // Sabitler
    // ================================
    
    const THEME_KEY = 'user-theme-preference';
    const THEME_ATTRIBUTE = 'data-theme';
    const THEMES = {
        LIGHT: 'light',
        DARK: 'dark'
    };

    // ================================
    // DOM Elemanları
    // ================================
    
    const toggleButton = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // ================================
    // Tema Yönetim Fonksiyonları
    // ================================

    /**
     * Kullanıcının sistem tema tercihini algılar
     * @returns {string} 'dark' veya 'light'
     */
    function getSystemThemePreference() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return THEMES.DARK;
        }
        return THEMES.LIGHT;
    }

    /**
     * LocalStorage'dan kayıtlı temayı getirir
     * @returns {string|null} Kayıtlı tema veya null
     */
    function getSavedTheme() {
        try {
            return localStorage.getItem(THEME_KEY);
        } catch (error) {
            console.warn('LocalStorage erişimi başarısız:', error);
            return null;
        }
    }

    /**
     * Temayı LocalStorage'a kaydeder
     * @param {string} theme - Kaydedilecek tema
     */
    function saveTheme(theme) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (error) {
            console.warn('LocalStorage\'a kayıt başarısız:', error);
        }
    }

    /**
     * Aktif temayı döndürür
     * @returns {string} Aktif tema
     */
    function getCurrentTheme() {
        return htmlElement.getAttribute(THEME_ATTRIBUTE) || THEMES.LIGHT;
    }

    /**
     * Temayı uygular
     * @param {string} theme - Uygulanacak tema
     */
    function applyTheme(theme) {
        // HTML elementine tema attribute'unu ekle
        htmlElement.setAttribute(THEME_ATTRIBUTE, theme);
        
        // Buton aria-label'ını güncelle
        if (toggleButton) {
            const newLabel = theme === THEMES.DARK 
                ? 'Switch to light mode' 
                : 'Switch to dark mode';
            toggleButton.setAttribute('aria-label', newLabel);
            toggleButton.setAttribute('title', newLabel);
        }

        // Tema değişikliği için custom event dispatch et
        const themeChangeEvent = new CustomEvent('themeChange', {
            detail: { theme }
        });
        document.dispatchEvent(themeChangeEvent);
    }

    /**
     * Temayı değiştirir (toggle)
     */
    function toggleTheme() {
        const currentTheme = getCurrentTheme();
        const newTheme = currentTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
        
        applyTheme(newTheme);
        saveTheme(newTheme);

        // Buton animasyonu için ripple effect
        createRippleEffect();
    }

    /**
     * Başlangıçta doğru temayı yükler
     */
    function initializeTheme() {
        // Öncelik sırası:
        // 1. LocalStorage'daki kayıtlı tema
        // 2. Sistem tercihi
        // 3. Varsayılan (light)
        
        const savedTheme = getSavedTheme();
        const systemTheme = getSystemThemePreference();
        const initialTheme = savedTheme || systemTheme;

        applyTheme(initialTheme);

        // İlk yükleme için localStorage'a kaydet (eğer yoksa)
        if (!savedTheme) {
            saveTheme(initialTheme);
        }
    }

    // ================================
    // Event Listeners
    // ================================

    /**
     * Toggle butonu click event'i
     */
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleTheme);

        // Keyboard accessibility (Enter ve Space)
        toggleButton.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleTheme();
            }
        });
    }

    /**
     * Sistem tema tercihindeki değişiklikleri dinle
     */
    if (window.matchMedia) {
        const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        // Modern tarayıcılar için
        if (darkModeMediaQuery.addEventListener) {
            darkModeMediaQuery.addEventListener('change', (event) => {
                // Sadece kullanıcı manuel tema seçmediyse sistem tercihini uygula
                const savedTheme = getSavedTheme();
                if (!savedTheme) {
                    const newTheme = event.matches ? THEMES.DARK : THEMES.LIGHT;
                    applyTheme(newTheme);
                }
            });
        }
        // Eski tarayıcılar için fallback
        else if (darkModeMediaQuery.addListener) {
            darkModeMediaQuery.addListener((event) => {
                const savedTheme = getSavedTheme();
                if (!savedTheme) {
                    const newTheme = event.matches ? THEMES.DARK : THEMES.LIGHT;
                    applyTheme(newTheme);
                }
            });
        }
    }

    // ================================
    // UI Enhancement Functions
    // ================================

    /**
     * Toggle butonuna ripple effect ekler
     */
    function createRippleEffect() {
        if (!toggleButton) return;

        toggleButton.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            toggleButton.style.transform = '';
        }, 150);
    }

    /**
     * Sayfa yüklenme animasyonu
     */
    function pageLoadAnimation() {
        // Body'ye fade-in class ekle
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.3s ease-in';
            document.body.style.opacity = '1';
        }, 10);
    }

    // ================================
    // Tema Değişikliği Event Listener
    // (Örnek kullanım için)
    // ================================

    /**
     * Tema değiştiğinde çalışacak custom handler
     */
    document.addEventListener('themeChange', (event) => {
        const { theme } = event.detail;
        console.log(`Theme changed to: ${theme}`);
        
        // Buraya tema değişiminde yapılacak ek işlemler eklenebilir
        // Örneğin: Analytics tracking, third-party widget updates, vb.
    });

    // ================================
    // Debugging ve Development Tools
    // ================================

    /**
     * Global tema kontrol fonksiyonları (development için)
     */
    if (typeof window !== 'undefined') {
        window.themeManager = {
            getCurrentTheme,
            setTheme: (theme) => {
                if (theme === THEMES.DARK || theme === THEMES.LIGHT) {
                    applyTheme(theme);
                    saveTheme(theme);
                } else {
                    console.error('Invalid theme. Use "light" or "dark"');
                }
            },
            resetTheme: () => {
                try {
                    localStorage.removeItem(THEME_KEY);
                    const systemTheme = getSystemThemePreference();
                    applyTheme(systemTheme);
                    console.log('Theme reset to system preference');
                } catch (error) {
                    console.error('Failed to reset theme:', error);
                }
            },
            getSavedTheme,
            getSystemTheme: getSystemThemePreference
        };
    }

    // ================================
    // Initialization
    // ================================

    /**
     * Sayfa yüklendiğinde çalışacak init fonksiyonu
     */
    function init() {
        // Temayı başlat
        initializeTheme();
        
        // Sayfa yüklenme animasyonu
        pageLoadAnimation();
        
        // Console'a bilgi mesajı
        console.log('🎨 Theme Toggle initialized');
        console.log('💡 Use window.themeManager for debugging');
    }

    // ================================
    // DOMContentLoaded Event
    // ================================

    // Sayfa tamamen yüklendiğinde init'i çalıştır
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM zaten hazırsa hemen çalıştır
        init();
    }

})();

/**
 * ================================================
 * Kullanım Örnekleri (Console'da)
 * ================================================
 * 
 * // Mevcut temayı öğren
 * window.themeManager.getCurrentTheme()
 * 
 * // Temayı manuel değiştir
 * window.themeManager.setTheme('dark')
 * window.themeManager.setTheme('light')
 * 
 * // Temayı sıfırla (sistem tercihine dön)
 * window.themeManager.resetTheme()
 * 
 * // Kayıtlı temayı görüntüle
 * window.themeManager.getSavedTheme()
 * 
 * // Sistem tema tercihini öğren
 * window.themeManager.getSystemTheme()
 * 
 * ================================================
 */
