import type { INodeProperties } from 'n8n-workflow';

export const meteringDecoratorDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					]
				}
			},
			"options": [
				{
					"name": "Metering Get",
					"value": "Metering Get",
					"action": "Meter Reading",
					"description": "Retrieves a metered reading using account (Stromkonto).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/metering/reading"
						}
					}
				},
				{
					"name": "Metering Post",
					"value": "Metering Post",
					"action": "Meter Reading",
					"description": "Post meter reading and get it decorated. Best practice is to first create a new Stromkonto with the register method and choose a nice secret to protect updates. Now regularly send updates to get readings (consumption) split into green power (1.8.1) and grey power (1.8.2).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metering/reading"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /metering/reading",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Get"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Account/Address (Stromkonto) to retrieve reading for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "account",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Get"
					]
				}
			}
		},
		{
			"displayName": "POST /metering/reading",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "1 8 0",
			"name": "1-8-0",
			"type": "number",
			"default": 0,
			"description": "Meter Reading (prefered in Wh)",
			"routing": {
				"send": {
					"property": "1.8.0",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"type": "string",
			"default": "",
			"description": "Stromkonto account (address) associated with this metering.",
			"routing": {
				"send": {
					"property": "account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "Energy",
			"name": "energy",
			"type": "number",
			"default": 0,
			"description": "Alias for 1.8.0",
			"routing": {
				"send": {
					"property": "energy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "Secret",
			"name": "secret",
			"type": "string",
			"default": "",
			"description": "Some private password you might choose on first update. However you need to use the same secret on every further posts.",
			"routing": {
				"send": {
					"property": "secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Alias for 1.8.0",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
		{
			"displayName": "Zip",
			"name": "zip",
			"type": "string",
			"default": "",
			"description": "Zipcode (Postleitzahl) of metered location",
			"routing": {
				"send": {
					"property": "zip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Metering Decorator"
					],
					"operation": [
						"Metering Post"
					]
				}
			}
		},
];
