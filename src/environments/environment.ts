export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api/v1',
  msalConfig: {
    clientId: 'YOUR_DEV_CLIENT_ID',
    tenantId: 'YOUR_TENANT_ID',
    redirectUri: 'http://localhost:4200',
    apiScope: 'api://YOUR_DEV_CLIENT_ID/access_as_user'
  }
};
