import type {CredentialsResolver, CroctCredentials} from '@croct/plug-nuxt/types';

const resolveCredentials: CredentialsResolver = async (event) => {

    const result = await $fetch<CroctCredentials>('/api/credentials.get')

    console.log('Result:', result);

    return result || null;

}

export default resolveCredentials;