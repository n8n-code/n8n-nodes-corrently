import type { INodeProperties } from 'n8n-workflow';

export const tseDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"TSE"
					]
				}
			},
			"options": [
				{
					"name": "Quittung TSE",
					"value": "Quittung TSE",
					"action": "Retrieve TSE (Technische Sicherheitseinrichtung) Data for a given receipt (Strom-Quittung).",
					"description": "Allows to retrieve all relevant data assiciated to a TSE service call. E.q. Input parameters, public key and signature.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/tse"
						}
					}
				},
				{
					"name": "Quittung TSE Data",
					"value": "Quittung TSE Data",
					"action": "Retrieve TSE (Technische Sicherheitseinrichtung) raw data  only for a given receipt (Strom-Quittung).",
					"description": "Allows to retrieve input string for a signing process.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/tsedata"
						}
					}
				},
				{
					"name": "Quittung TS Esignature",
					"value": "Quittung TS Esignature",
					"action": "Retrieve TSE (Technische Sicherheitseinrichtung) Signature only for a given receipt (Strom-Quittung).",
					"description": "Allows to retrieve digital signature for a given receipt.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/tsesignature"
						}
					}
				},
				{
					"name": "Quittung Zugferd",
					"value": "Quittung Zugferd",
					"action": "Retrieve Zugferd XML for a given receipt (Strom-Quittung).",
					"description": "Allows to retrieve XML of the zugferd invoice.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/quittung/zugferd"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /quittung/tse",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TSE"
					],
					"operation": [
						"Quittung TSE"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Quittung Identifier  (serialnumber generated during receipt generation process)",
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
						"TSE"
					],
					"operation": [
						"Quittung TSE"
					]
				}
			}
		},
		{
			"displayName": "POST /quittung/tsedata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TSE"
					],
					"operation": [
						"Quittung TSE Data"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Quittung Identifier  (serialnumber generated during receipt generation process)",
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
						"TSE"
					],
					"operation": [
						"Quittung TSE Data"
					]
				}
			}
		},
		{
			"displayName": "POST /quittung/tsesignature",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TSE"
					],
					"operation": [
						"Quittung TS Esignature"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Quittung Identifier  (serialnumber generated during receipt generation process)",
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
						"TSE"
					],
					"operation": [
						"Quittung TS Esignature"
					]
				}
			}
		},
		{
			"displayName": "GET /quittung/zugferd",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"TSE"
					],
					"operation": [
						"Quittung Zugferd"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Quittung Identifier  (serialnumber generated during receipt generation process)",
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
						"TSE"
					],
					"operation": [
						"Quittung Zugferd"
					]
				}
			}
		},
];
