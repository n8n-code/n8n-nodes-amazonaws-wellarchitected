import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsWellarchitected implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Wellarchitected',
		name: 'N8nDevAmazonawsWellarchitected',
		icon: { light: 'file:./amazonaws-wellarchitected.png', dark: 'file:./amazonaws-wellarchitected.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Well-Architected Tool API Reference. Programmatic access to AWS Well-Architected Framework.',
		defaults: { name: 'Amazonaws Wellarchitected' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsWellarchitectedApi',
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
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
