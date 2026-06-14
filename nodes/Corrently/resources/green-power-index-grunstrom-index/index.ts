import type { INodeProperties } from 'n8n-workflow';

export const greenPowerIndexGrunstromIndexDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Green Power Index Grunstrom Index"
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
				},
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
				},
				{
					"name": "Gsi Marketdata",
					"value": "Gsi Marketdata",
					"action": "Marketdata",
					"description": "Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/gsi/marketdata"
						}
					}
				},
				{
					"name": "Gsi Prediction",
					"value": "Gsi Prediction",
					"action": "Prediction",
					"description": "Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/gsi/prediction"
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Besthour"
					]
				}
			}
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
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
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Dispatch"
					]
				}
			}
		},
		{
			"displayName": "GET /gsi/marketdata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Marketdata"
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
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Marketdata"
					]
				}
			}
		},
		{
			"displayName": "GET /gsi/prediction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Prediction"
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
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Prediction"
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
						"Green Power Index Grunstrom Index"
					],
					"operation": [
						"Gsi Prediction"
					]
				}
			}
		},
];
