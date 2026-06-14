import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class CorrentlyApi implements ICredentialType {
        name = 'N8nDevCorrentlyApi';

        displayName = 'Corrently API';

        icon: Icon = { light: 'file:../nodes/Corrently/corrently.png', dark: 'file:../nodes/Corrently/corrently.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.corrently.io/v2.0',
                        required: true,
                        placeholder: 'https://api.corrently.io/v2.0',
                        description: 'The base URL of your Corrently API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
