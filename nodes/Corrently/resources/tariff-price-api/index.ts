import type { INodeProperties } from 'n8n-workflow';

export const tariffPriceApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					]
				}
			},
			"options": [
				{
					"name": "Tariffcomponents",
					"value": "Tariffcomponents",
					"action": "Energy Tariff price components",
					"description": "Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tariff/components"
						}
					}
				},
				{
					"name": "Tariff SLPH 0",
					"value": "Tariff SLPH 0",
					"action": "Energy Tariff information",
					"description": "Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tariff/slph0"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tariff/components",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "Zipcode (Postzleitzahl) of a city in Germany.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "Valid email address to assign request to (pre offer generation). Ensure GDPR (DSGVO) at any time",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "Kwha",
			"name": "kwha",
			"description": "Total amount of energy in kilo-watt-hours per year. (sample 2100)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "kwha",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "Milliseconds",
			"name": "milliseconds",
			"description": "If provided all results will be scaled to this timeframe",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "milliseconds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "Wh",
			"name": "wh",
			"description": "If provided together with milliseconds, a cost component stament for a particular event (like charging a car) will be created.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "wh",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariffcomponents"
					]
				}
			}
		},
		{
			"displayName": "GET /tariff/slph0",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariff SLPH 0"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"description": "Zipcode (Postzleitzahl) of a city in Germany.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "zipcode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tariff Price API"
					],
					"operation": [
						"Tariff SLPH 0"
					]
				}
			}
		},
];
