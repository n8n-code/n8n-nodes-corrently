import type { INodeProperties } from 'n8n-workflow';

export const smartHomeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					]
				}
			},
			"options": [
				{
					"name": "Gsi Besthour",
					"value": "Gsi Besthour",
					"action": "Get best hour (with most regional green energy) in a given timeframe.",
					"description": "Simple Wrapper around the GreenPowerIndex for easy integration into almost any SmartHome system that allows access to a JSON/REST Service This endpoint is designed to indicate if a device should be turned on or off. (Switch state).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/gsi/bestHour"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /gsi/bestHour",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"description": "Zipcode (Postleitzahl) of a city in Germany.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"description": "Any valid Stromkonto account (address).",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
		},
		{
			"displayName": "Timeframe",
			"name": "timeframe",
			"description": "Number of hours to check (default 24 hours from now).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeframe",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
		},
		{
			"displayName": "Hours",
			"name": "hours",
			"description": "How many hours in row do you need the device turned on?",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "hours",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Smart Home"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
		},
];
