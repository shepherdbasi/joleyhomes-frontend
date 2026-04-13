export const environment = {
  production: true,
  apiBaseUrl: 'https://YOUR_CONTAINER_APP_URL/api/v1',
  msalConfig: {
    clientId: 'YOUR_PROD_CLIENT_ID',
    tenantId: 'YOUR_TENANT_ID',
    redirectUri: 'https://YOUR_STATIC_WEB_APP_URL',
    apiScope: 'api://YOUR_PROD_CLIENT_ID/access_as_user'
  }
};
