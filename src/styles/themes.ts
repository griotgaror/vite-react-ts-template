export interface ThemeData {
    primaryColor: string;
    secondaryColor: string;
    detailColor1: string;
    detailColor2: string;
}

export const themes = {
    Default: {
        primaryColor: '#021a3a',
        secondaryColor: '#002650',
        detailColor1: '#002853',
        detailColor2: '#0e57ca',
    },
} as const satisfies Record<string, ThemeData>;

export type Theme = keyof typeof themes;

export const defaultTheme: Theme = 'Default';

export const htmlInjectStyle = `
    <style>
        html {
            background-color: ${themes[defaultTheme].primaryColor} !important;
        }
    </style>
`;
