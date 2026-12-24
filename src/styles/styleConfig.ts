import 'styled-components';
import { DefaultTheme } from 'styled-components';
import { defaultTheme, Theme, ThemeData, themes } from './themes';

declare module 'styled-components' {
    export interface DefaultTheme extends ThemeData {
        layout: {
            borderRad: string;
            btnSpace: string;
            iconSize: string;
            boxShadow: string;
        };
        colors: {
            txt: string;
            iconColor: string;
        };
    }
}

export const generateStyleConfig = function (selectedTheme: string | null): DefaultTheme {
    const themeKey =
        selectedTheme && Object.prototype.hasOwnProperty.call(themes, selectedTheme)
            ? (selectedTheme as Theme)
            : defaultTheme;

    return {
        ...themes[themeKey],
        layout: {
            borderRad: '6px',
            btnSpace: '0.8rem',
            iconSize: '20.5px',
            boxShadow: '3px 3px 15px rgba(20, 20, 20, 30%)',
        },
        colors: {
            txt: '#F2E4E4',
            iconColor: 'rgb(250, 250, 250)',
        },
    };
};
