import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'io.studpay.app',
    appName: 'studpay',
    webDir: 'dist/studpay/browser',
    server: {
        androidScheme: 'https'
    }
};

export default config;
