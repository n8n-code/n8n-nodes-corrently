import type { INodeProperties } from 'n8n-workflow';

export const ocppDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"OCPP"
					]
				}
			},
			"options": [
				{
					"name": "Ocpp Sessions",
					"value": "Ocpp Sessions",
					"action": "Last Session Info",
					"description": "Returns lastSession info of OCCP Cloud service for clearing in corrently ecosystem. Might be tested via [OCPP cloud simulator](https://ocpp.corrently.cloud).\nLast session Info of managed EV charging stations connected to the correnty ecosystem.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alternative/ocpp/lastSessions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /alternative/ocpp/lastSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OCPP"
					],
					"operation": [
						"Ocpp Sessions"
					]
				}
			}
		},
];
