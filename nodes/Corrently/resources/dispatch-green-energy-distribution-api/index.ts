import type { INodeProperties } from 'n8n-workflow';

export const dispatchGreenEnergyDistributionApiDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dispatch Green Energy Distribution API"
					]
				}
			},
			"options": [
				{
					"name": "Gsi Dispatch",
					"value": "Gsi Dispatch",
					"action": "Dispatch (Green Energy Distribution Schedule)",
					"description": "Dispatch of green energy has two aspects to consider:\n  - Availability of gerneration facility (depends on weather and installed capacity)\n  - Demand of energy\nUsing the green power index (GrünstromIndex) we have received a tool to automate distribution of energy in order to prevent redispatch situations. Doing this alows to opimize resource usage (tactical) and leverage data for investment planning (strategic).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/gsi/dispatch"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /gsi/dispatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dispatch Green Energy Distribution API"
					],
					"operation": [
						"Gsi Dispatch"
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
						"Dispatch Green Energy Distribution API"
					],
					"operation": [
						"Gsi Dispatch"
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
						"Dispatch Green Energy Distribution API"
					],
					"operation": [
						"Gsi Dispatch"
					]
				}
			}
		},
];
