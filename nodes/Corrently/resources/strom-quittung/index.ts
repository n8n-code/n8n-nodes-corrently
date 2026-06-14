import type { INodeProperties } from 'n8n-workflow';

export const stromQuittungDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Strom Quittung"
					]
				}
			},
			"options": [
				{
					"name": "Quittung Comit",
					"value": "Quittung Comit",
					"action": "Finishs a collection of data and finalizes receipt. Use this method after collecting all data via quittung/prepare",
					"description": "Uses collected fields or provided fields to create a final receipt (Strom-Quittung).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/commit"
						}
					}
				},
				{
					"name": "Quittung Create",
					"value": "Quittung Create",
					"action": "Create a receipt for an energy delivery (only valid in Germany).",
					"description": "Creates a full featured receipt (Quittung) for an energy delivery as it appears on a charging session or similar events. Allows to embed receipt generation directly into external services.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/create"
						}
					}
				},
				{
					"name": "Quittung Prepare",
					"value": "Quittung Prepare",
					"action": "Allows to collect data with several requests (or a single) for a receipt.",
					"description": "During the first call an account parameter will be returned within the result object. Any other parameter will be set inside the preperation. If account is put into body/request in following requests, the existing collection will be extended/updated with the provided body parameters/values.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quittung/prepare"
						}
					}
				},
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
			"displayName": "POST /quittung/commit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Strom Quittung"
					],
					"operation": [
						"Quittung Comit"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"type": "string",
			"default": "",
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
						"Strom Quittung"
					],
					"operation": [
						"Quittung Comit"
					]
				}
			}
		},
		{
			"displayName": "POST /quittung/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Strom Quittung"
					],
					"operation": [
						"Quittung Create"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Strom Quittung"
					],
					"operation": [
						"Quittung Create"
					]
				}
			}
		},
		{
			"displayName": "POST /quittung/prepare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Strom Quittung"
					],
					"operation": [
						"Quittung Prepare"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"type": "string",
			"default": "",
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
						"Strom Quittung"
					],
					"operation": [
						"Quittung Prepare"
					]
				}
			}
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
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
						"Strom Quittung"
					],
					"operation": [
						"Quittung Zugferd"
					]
				}
			}
		},
];
