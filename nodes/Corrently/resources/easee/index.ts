import type { INodeProperties } from 'n8n-workflow';

export const easeeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Easee"
					]
				}
			},
			"options": [
				{
					"name": "Easee Sessions",
					"value": "Easee Sessions",
					"action": "Returns lastSession info for all easee wallboxes (chargers) given user has access to.",
					"description": "Refer to easee.cloud API for details.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alternative/easee/lastSessions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /alternative/easee/lastSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Easee"
					],
					"operation": [
						"Easee Sessions"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"description": "Username as used on easy.cloud",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Easee"
					],
					"operation": [
						"Easee Sessions"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"description": "Password as used on easy.cloud",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "password",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Easee"
					],
					"operation": [
						"Easee Sessions"
					]
				}
			}
		},
];
