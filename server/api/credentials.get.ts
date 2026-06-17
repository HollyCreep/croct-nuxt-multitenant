import { getRequestHost, type H3Event } from "h3";
import type { CroctCredentials } from "@croct/plug-nuxt/types";

export default defineEventHandler(async (event) => {
    const TENANTS: Record<string, CroctCredentials | null> = {
        'acme.localhost': {appId: 'b931aa85-261b-40d3-8189-03a9a29cd817', apiKey: '56b46bdb-f84d-4fbf-b0ee-794de1d46834:ES256;MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg7V1/7XRXVUTzrcprw0xM0QOdc+/W2AZU00Nc55tm4GOhRANCAATGicVqmJP5cTalp1+MmmNoltJJpj2OF6j7xO7vUMGYR1zDrSWAJC8kxz0HVrkZHj8KM6sbbrvwQsIUcSmTmotL'},
        'globex.localhost': { appId: '123', apiKey: '321' },
        'test.localhost': null,
    };

    const fakeApiRequest = (event: H3Event): Promise<CroctCredentials | null> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const sucesso = true;

                    if (sucesso) {
                        const host = getRequestHost(event) || '';
                        const subdomain = host.split(':')[0];

                        resolve(TENANTS[subdomain] ?? null);
                    } else {
                        reject(new Error("Falha ao conectar com o servidor."));
                    }
                } catch (error) {
                    reject(error);
                }
            }, 500);
        });
    };

    const res = await fakeApiRequest(event);

    return res
});