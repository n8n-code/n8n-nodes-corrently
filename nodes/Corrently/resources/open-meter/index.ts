import type { INodeProperties } from 'n8n-workflow';

export const openMeterDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Open METER"
					]
				}
			},
			"options": [
				{
					"name": "Om Activities",
					"value": "Om Activities",
					"action": "Public shared smart meters installed in Germany and available for subservices and exploration.",
					"description": "Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alternative/openmeter/activities"
						}
					}
				},
				{
					"name": "Om Meters",
					"value": "Om Meters",
					"action": "Public shared smart meters installed in Germany and available for subservices and exploration.",
					"description": "Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alternative/openmeter/meters"
						}
					}
				},
				{
					"name": "Om Readings",
					"value": "Om Readings",
					"action": "Public shared smart meters installed in Germany and available for subservices and exploration.",
					"description": "Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/alternative/openmeter/readings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /alternative/openmeter/activities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Open METER"
					],
					"operation": [
						"Om Activities"
					]
				}
			}
		},
		{
			"displayName": "GET /alternative/openmeter/meters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Open METER"
					],
					"operation": [
						"Om Meters"
					]
				}
			}
		},
		{
			"displayName": "GET /alternative/openmeter/readings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Open METER"
					],
					"operation": [
						"Om Readings"
					]
				}
			}
		},
];
