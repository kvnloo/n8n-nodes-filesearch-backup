import type { Icon, ICredentialType, INodeProperties } from 'n8n-workflow';

/**
 * App-only Microsoft Graph access for SharePoint and OneDrive. Extends n8n's
 * OAuth2 credential with the client-credentials grant, so n8n requests,
 * caches and refreshes the token. Client ID and Client Secret come from
 * oAuth2Api; the node also sends them, with the tenant ID, to File Search for
 * indexing.
 */
export class CaptainMicrosoft365OAuth2Api implements ICredentialType {
	name = 'captainMicrosoft365OAuth2Api';

	extends = ['oAuth2Api'];

	displayName = 'Captain File Search: Microsoft 365 OAuth2 API';

	icon: Icon = { light: 'file:captain.png', dark: 'file:captain.png' };

	documentationUrl = 'https://docs.filesearch.dev';

	properties: INodeProperties[] = [
		{
			displayName:
				'Used for SharePoint and OneDrive. Create an Entra ID app registration with the Sites.Read.All and Files.Read.All application permissions, and grant admin consent.',
			name: 'notice',
			type: 'notice',
			default: '',
		},
		{
			displayName: 'Grant Type',
			name: 'grantType',
			type: 'hidden',
			default: 'clientCredentials',
		},
		{
			displayName: 'Tenant ID',
			name: 'tenantId',
			type: 'string',
			default: '',
			required: true,
			description: 'Directory (tenant) ID, a GUID, or your tenant domain',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: '=https://login.microsoftonline.com/{{$self["tenantId"]}}/oauth2/v2.0/token',
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: '=https://login.microsoftonline.com/{{$self["tenantId"]}}/oauth2/v2.0/authorize',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: 'https://graph.microsoft.com/.default',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
	];
}
