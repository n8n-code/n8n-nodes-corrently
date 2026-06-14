import type { INodeProperties } from 'n8n-workflow';

export const stromkontoLedgerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					]
				}
			},
			"options": [
				{
					"name": "Stromkonto Balances",
					"value": "Stromkonto Balances",
					"action": "Balances",
					"description": "Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stromkonto/balances"
						}
					}
				},
				{
					"name": "Stromkonto Choices",
					"value": "Stromkonto Choices",
					"action": "Selectable Choices for customer",
					"description": "Signable choices (contract changes) for customer.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stromkonto/choices"
						}
					}
				},
				{
					"name": "Stromkonto Login",
					"value": "Stromkonto Login",
					"action": "Login (via Mail)",
					"description": "Sends a mail to a given email address to login this user. This function makes life a bit easier in order to not having to deal with private key protection on the user side as a shared key is used to sign transactions onbehalf of a particular account.  However viewing consensus information (balances) are public and *might move* from account to account without prior notification. Best practice for third party uses is to always start a session with the login RESP call and only create a user in case the response indicates an `unregistered` status.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stromkonto/login"
						}
					}
				},
				{
					"name": "Prepare Transaction",
					"value": "Prepare Transaction",
					"action": "Prepare Transaction",
					"description": "Prepares and inques a transaction (transfer) between two accounts (Stromkonten). This might be used to send any balanced entity. Using this endpoint will only prepare the transaction and enques it for signing and countersigning. This is done from within the user UI using validation process. Note: This API method does not validate any transations. In other words authentication, authorization, validation and actual transfer of value is done using a smart contract during processing in the energy blockchain.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stromkonto/prepareTransaction"
						}
					}
				},
				{
					"name": "Stromkonto Register",
					"value": "Stromkonto Register",
					"action": "Register (new Stromkonto)",
					"description": "Calling this method with an unregistered (new) email will create a new account (Stromkonto) with all balances having a value of `0` and no transaction history. In addition some basic properties like region and zipcode are set to allow further operation of account.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stromkonto/register"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /stromkonto/balances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Balances"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Ethereum style address referencing a valid account (AKA Stromkonto).",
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Balances"
					]
				}
			}
		},
		{
			"displayName": "GET /stromkonto/choices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Choices"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"description": "Ethereum style address referencing a valid account alias (never use Stromkonto directly!).",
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Choices"
					]
				}
			}
		},
		{
			"displayName": "POST /stromkonto/login",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Login"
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Login"
					]
				}
			}
		},
		{
			"displayName": "POST /stromkonto/prepareTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "Account",
			"name": "account",
			"type": "string",
			"default": "",
			"description": "Stromkonto account address of sender",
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "Signature",
			"name": "signature",
			"type": "string",
			"default": "",
			"description": "Signature per Stromkonto setting (might be simple email confirmation link)",
			"routing": {
				"send": {
					"property": "signature",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"type": "string",
			"default": "",
			"description": "Stromkonto account address of reciever",
			"routing": {
				"send": {
					"property": "to",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Amount to transfer (in Watthours for electricity, or pcs for trees)",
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "Variation",
			"name": "variation",
			"type": "options",
			"default": "gsb",
			"options": [
				{
					"name": "Gsb",
					"value": "gsb"
				},
				{
					"name": "Erzeugung",
					"value": "erzeugung"
				},
				{
					"name": "Eigenstrom",
					"value": "eigenstrom"
				},
				{
					"name": "Co 2",
					"value": "co2"
				},
				{
					"name": "Baeume",
					"value": "baeume"
				}
			],
			"routing": {
				"send": {
					"property": "variation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Prepare Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /stromkonto/register",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Register"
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
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Register"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "first_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Register"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Register"
					]
				}
			}
		},
		{
			"displayName": "Zipcode",
			"name": "zipcode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "zipcode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Stromkonto Ledger"
					],
					"operation": [
						"Stromkonto Register"
					]
				}
			}
		},
];
