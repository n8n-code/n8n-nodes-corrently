import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { stromkontoLedgerDescription } from './resources/stromkonto-ledger';
import { greenPowerIndexGrunstromIndexDescription } from './resources/green-power-index-grunstrom-index';
import { dispatchGreenEnergyDistributionApiDescription } from './resources/dispatch-green-energy-distribution-api';
import { meteringDecoratorDescription } from './resources/metering-decorator';
import { tariffPriceApiDescription } from './resources/tariff-price-api';
import { wiMWechselprozesseImMesswesenStromStatusApiDescription } from './resources/wi-m-wechselprozesse-im-messwesen-strom-status-api';
import { smartHomeDescription } from './resources/smart-home';
import { openMeterDescription } from './resources/open-meter';
import { easeeDescription } from './resources/easee';
import { ocppDescription } from './resources/ocpp';
import { stromQuittungDescription } from './resources/strom-quittung';
import { tseDescription } from './resources/tse';

export class Corrently implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Corrently',
                name: 'N8nDevCorrently',
                icon: { light: 'file:./corrently.png', dark: 'file:./corrently.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Corrently derives from Italian corrente, meaning energy.',
                defaults: { name: 'Corrently' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCorrentlyApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Stromkonto Ledger",
					"value": "Stromkonto Ledger",
					"description": "Managing accounts and balances for market partners (eq. households, grid operators, traders,..) Stromkonto is based on distributed ledger technology (AKA Blockchain). Instead of using the REST Api to access any energy ledger, you might act as a blockchain node and use the published ABI definitions to get the same results and/or run transactions directly.\n"
				},
				{
					"name": "Green Power Index Grunstrom Index",
					"value": "Green Power Index Grunstrom Index",
					"description": "Green Power Index (GrünstromIndex), an AI based service to forecast energy sources in the grid (regionale Stromherkunft).\nFurther Details and sample implementation is available at [gruenstromindex.de](https://www.gruenstromindex.de/).\n"
				},
				{
					"name": "Dispatch Green Energy Distribution API",
					"value": "Dispatch Green Energy Distribution API",
					"description": "Provides latest dispatch information of green energy at a specific location in Germany (Herkunft/GrünstromMix). It allows to do schedule management (Fahrplanmanagement) of green energy generation facilities, demand and resilience management for grid operators. The public version (OpenAPI) is always post fact. If you are interessted in pre fact (forecast) data, you might get in contact with STROMDAO GmbH.\n"
				},
				{
					"name": "Metering Decorator",
					"value": "Metering Decorator",
					"description": "Allows to virtualy act as an Meter Point Operator by decorating meter readings with GreenPowerIndex (GrünstromIndex) handles. In principal this service decorates meter [OBIS Code](https://de.wikipedia.org/wiki/OBIS-Kennzahlen) 1.8.0 values to 1.8.1 and 1.8.2 according to the local and actual GSI value. A signature gets applied to the reading and all three OBIS values get hashed into the Energychain for consensus (e.q. creating balancing groups). CO2 footprint of a meter gets provided (as of first reading pushed).This works in conjunction with German Smart Meter Gateways (as of March 2020).\n"
				},
				{
					"name": "Tariff Price API",
					"value": "Tariff Price API",
					"description": "Tariff information for the German market region. Provides base price and energy price information for private households (Standardlastprofil H0, SLP H0 Tarifinformation)."
				},
				{
					"name": "Wi M Wechselprozesse Im Messwesen Strom Status API",
					"value": "Wi M Wechselprozesse Im Messwesen Strom Status API",
					"description": "Access to status information of an existing metering change and allocation process."
				},
				{
					"name": "Smart Home",
					"value": "Smart Home",
					"description": "Helper services and endpoints for smarthome and home automation systems."
				},
				{
					"name": "Open METER",
					"value": "Open METER",
					"description": "Alternative access to OpenMeter Data."
				},
				{
					"name": "Easee",
					"value": "Easee",
					"description": "Alternative access to EASEE.cloud Data."
				},
				{
					"name": "OCPP",
					"value": "OCPP",
					"description": "Alternative access to Corrently OCPP Data (hosted cloud backend)."
				},
				{
					"name": "Strom Quittung",
					"value": "Strom Quittung",
					"description": "Self-Service to create a full receipt (Quittung) for energy delivery in case of submetering. Please refer to [Strom-Quittung](http://strom-quittung.de) for a sample usage.\n"
				},
				{
					"name": "TSE",
					"value": "TSE",
					"description": "Technische Sicherheitseinrichtung - use in context of strom-quittungen to get digitaly signed receipts."
				}
			],
			"default": ""
		},
		...stromkontoLedgerDescription,
		...greenPowerIndexGrunstromIndexDescription,
		...dispatchGreenEnergyDistributionApiDescription,
		...meteringDecoratorDescription,
		...tariffPriceApiDescription,
		...wiMWechselprozesseImMesswesenStromStatusApiDescription,
		...smartHomeDescription,
		...openMeterDescription,
		...easeeDescription,
		...ocppDescription,
		...stromQuittungDescription,
		...tseDescription
                ],
        };
}
