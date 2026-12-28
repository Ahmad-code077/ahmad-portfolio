export type Theme = 'light' | 'dark';

const KEY = 'theme';
const EVENT = 'themechange';
const query = () => window.matchMedia('(prefers-color-scheme: dark)');

/** Runs in <head> before first paint so the page never flashes the wrong theme. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export const getTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

const apply = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new Event(EVENT));
};

/** An explicit choice is remembered; until then the site follows the system setting. */
export const setTheme = (theme: Theme) => {
    try {
        localStorage.setItem(KEY, theme);
    } catch {}
    apply(theme);
};

export const subscribeTheme = (onChange: () => void) => {
    const followSystem = (e: MediaQueryListEvent) => {
        let stored: string | null = null;
        try {
            stored = localStorage.getItem(KEY);
        } catch {}
        if (stored !== 'light' && stored !== 'dark') apply(e.matches ? 'dark' : 'light');
    };
    const mq = query();
    mq.addEventListener('change', followSystem);
    window.addEventListener(EVENT, onChange);
    return () => {
        mq.removeEventListener('change', followSystem);
        window.removeEventListener(EVENT, onChange);
    };
};
