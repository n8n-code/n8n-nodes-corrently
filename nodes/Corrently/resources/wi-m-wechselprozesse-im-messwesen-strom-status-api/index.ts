import type { INodeProperties } from 'n8n-workflow';

export const wiMWechselprozesseImMesswesenStromStatusApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Wi M Wechselprozesse Im Messwesen Strom Status API"
					]
				}
			},
			"options": [
				{
					"name": "Wimstatus",
					"value": "Wimstatus",
					"action": "WiM Proess Informtion",
					"description": "Access to status information of an existing metering change and allocation process.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/wim/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /wim/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Wi M Wechselprozesse Im Messwesen Strom Status API"
					],
					"operation": [
						"Wimstatus"
					]
				}
			}
		},
		{
			"displayName": "Vid",
			"name": "vid",
			"description": "VID key of the process.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wi M Wechselprozesse Im Messwesen Strom Status API"
					],
					"operation": [
						"Wimstatus"
					]
				}
			}
		},
];
