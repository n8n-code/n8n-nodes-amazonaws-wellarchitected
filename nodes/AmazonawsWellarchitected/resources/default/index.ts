import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Lenses",
					"value": "Associate Lenses",
					"action": "Associate Lenses",
					"description": "<p>Associate a lens to a workload.</p> <p>Up to 10 lenses can be associated with a workload in a single API operation. A maximum of 20 lenses can be associated with a workload.</p> <note> <p> <b>Disclaimer</b> </p> <p>By accessing and/or applying custom lenses created by another Amazon Web Services user or account, you acknowledge that custom lenses created by other users and shared with you are Third Party Content as defined in the Amazon Web Services Customer Agreement. </p> </note>",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/associateLenses"
						}
					}
				},
				{
					"name": "Create Lens Share",
					"value": "Create Lens Share",
					"action": "Create Lens Share",
					"description": "<p>Create a lens share.</p> <p>The owner of a lens can share it with other Amazon Web Services accounts, users, an organization, and organizational units (OUs) in the same Amazon Web Services Region. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be shared.</p> <p> Shared access to a lens is not removed until the lens invitation is deleted.</p> <p>If you share a lens with an organization or OU, all accounts in the organization or OU are granted access to the lens.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-sharing.html\">Sharing a custom lens</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/shares"
						}
					}
				},
				{
					"name": "List Lens Shares",
					"value": "List Lens Shares",
					"action": "List Lens Shares",
					"description": "List the lens shares associated with the lens.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/shares"
						}
					}
				},
				{
					"name": "Create Lens Version",
					"value": "Create Lens Version",
					"action": "Create Lens Version",
					"description": "<p>Create a new lens version.</p> <p>A lens can have up to 100 versions.</p> <p>Use this operation to publish a new lens version after you have imported a lens. The <code>LensAlias</code> is used to identify the lens to be published. The owner of a lens can share the lens with other Amazon Web Services accounts and users in the same Amazon Web Services Region. Only the owner of a lens can delete it. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/versions"
						}
					}
				},
				{
					"name": "Create Milestone",
					"value": "Create Milestone",
					"action": "Create Milestone",
					"description": "Create a milestone for an existing workload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/milestones"
						}
					}
				},
				{
					"name": "Create Workload",
					"value": "Create Workload",
					"action": "Create Workload",
					"description": "<p>Create a new workload.</p> <p>The owner of a workload can share the workload with other Amazon Web Services accounts, users, an organization, and organizational units (OUs) in the same Amazon Web Services Region. Only the owner of a workload can delete it.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/userguide/define-workload.html\">Defining a Workload</a> in the <i>Well-Architected Tool User Guide</i>.</p> <important> <p>Either <code>AwsRegions</code>, <code>NonAwsRegions</code>, or both must be specified when creating a workload.</p> <p>You also must specify <code>ReviewOwner</code>, even though the parameter is listed as not being required in the following section. </p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads"
						}
					}
				},
				{
					"name": "Create Workload Share",
					"value": "Create Workload Share",
					"action": "Create Workload Share",
					"description": "<p>Create a workload share.</p> <p>The owner of a workload can share it with other Amazon Web Services accounts and users in the same Amazon Web Services Region. Shared access to a workload is not removed until the workload invitation is deleted.</p> <p>If you share a workload with an organization or OU, all accounts in the organization or OU are granted access to the workload.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/userguide/workloads-sharing.html\">Sharing a workload</a> in the <i>Well-Architected Tool User Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/shares"
						}
					}
				},
				{
					"name": "List Workload Shares",
					"value": "List Workload Shares",
					"action": "List Workload Shares",
					"description": "List the workload shares associated with the workload.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/shares"
						}
					}
				},
				{
					"name": "Delete Lens",
					"value": "Delete Lens",
					"action": "Delete Lens",
					"description": "<p>Delete an existing lens.</p> <p>Only the owner of a lens can delete it. After the lens is deleted, Amazon Web Services accounts and users that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads. </p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}#ClientRequestToken&LensStatus"
						}
					}
				},
				{
					"name": "Delete Lens Share",
					"value": "Delete Lens Share",
					"action": "Delete Lens Share",
					"description": "<p>Delete a lens share.</p> <p>After the lens share is deleted, Amazon Web Services accounts, users, organizations, and organizational units (OUs) that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/shares/{{$parameter[\"ShareId\"]}}#ClientRequestToken"
						}
					}
				},
				{
					"name": "Delete Workload",
					"value": "Delete Workload",
					"action": "Delete Workload",
					"description": "Delete an existing workload.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}#ClientRequestToken"
						}
					}
				},
				{
					"name": "Delete Workload Share",
					"value": "Delete Workload Share",
					"action": "Delete Workload Share",
					"description": "Delete a workload share.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/shares/{{$parameter[\"ShareId\"]}}#ClientRequestToken"
						}
					}
				},
				{
					"name": "Disassociate Lenses",
					"value": "Disassociate Lenses",
					"action": "Disassociate Lenses",
					"description": "<p>Disassociate a lens from a workload.</p> <p>Up to 10 lenses can be disassociated from a workload in a single API operation.</p> <note> <p>The Amazon Web Services Well-Architected Framework lens (<code>wellarchitected</code>) cannot be removed from a workload.</p> </note>",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/disassociateLenses"
						}
					}
				},
				{
					"name": "Export Lens",
					"value": "Export Lens",
					"action": "Export Lens",
					"description": "<p>Export an existing lens.</p> <p>Only the owner of a lens can export it. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be exported.</p> <p>Lenses are defined in JSON. For more information, see <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html\">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/export"
						}
					}
				},
				{
					"name": "Get Answer",
					"value": "Get Answer",
					"action": "Get Answer",
					"description": "Get the answer to a specific question in a workload review.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/answers/{{$parameter[\"QuestionId\"]}}"
						}
					}
				},
				{
					"name": "Update Answer",
					"value": "Update Answer",
					"action": "Update Answer",
					"description": "Update the answer to a specific question in a workload review.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/answers/{{$parameter[\"QuestionId\"]}}"
						}
					}
				},
				{
					"name": "Get Consolidated Report",
					"value": "Get Consolidated Report",
					"action": "Get Consolidated Report",
					"description": "<p>Get a consolidated report of your workloads.</p> <p>You can optionally choose to include workloads that have been shared with you.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/consolidatedReport#Format"
						}
					}
				},
				{
					"name": "Get Lens",
					"value": "Get Lens",
					"action": "Get Lens",
					"description": "Get an existing lens.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}"
						}
					}
				},
				{
					"name": "Get Lens Review",
					"value": "Get Lens Review",
					"action": "Get Lens Review",
					"description": "Get lens review.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}"
						}
					}
				},
				{
					"name": "Update Lens Review",
					"value": "Update Lens Review",
					"action": "Update Lens Review",
					"description": "Update lens review for a particular workload.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}"
						}
					}
				},
				{
					"name": "Get Lens Review Report",
					"value": "Get Lens Review Report",
					"action": "Get Lens Review Report",
					"description": "Get lens review report.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/report"
						}
					}
				},
				{
					"name": "Get Lens Version Difference",
					"value": "Get Lens Version Difference",
					"action": "Get Lens Version Difference",
					"description": "Get lens version differences.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/lenses/{{$parameter[\"LensAlias\"]}}/versionDifference"
						}
					}
				},
				{
					"name": "Get Milestone",
					"value": "Get Milestone",
					"action": "Get Milestone",
					"description": "Get a milestone for an existing workload.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/milestones/{{$parameter[\"MilestoneNumber\"]}}"
						}
					}
				},
				{
					"name": "Get Workload",
					"value": "Get Workload",
					"action": "Get Workload",
					"description": "Get an existing workload.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}"
						}
					}
				},
				{
					"name": "Update Workload",
					"value": "Update Workload",
					"action": "Update Workload",
					"description": "Update an existing workload.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}"
						}
					}
				},
				{
					"name": "Import Lens",
					"value": "Import Lens",
					"action": "Import Lens",
					"description": "<p>Import a new custom lens or update an existing custom lens.</p> <p>To update an existing custom lens, specify its ARN as the <code>LensAlias</code>. If no ARN is specified, a new custom lens is created.</p> <p>The new or updated lens will have a status of <code>DRAFT</code>. The lens cannot be applied to workloads or shared with other Amazon Web Services accounts until it's published with <a>CreateLensVersion</a>.</p> <p>Lenses are defined in JSON. For more information, see <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html\">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <p>A custom lens cannot exceed 500 KB in size.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/importLens"
						}
					}
				},
				{
					"name": "List Answers",
					"value": "List Answers",
					"action": "List Answers",
					"description": "List of answers for a particular workload and lens.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/answers"
						}
					}
				},
				{
					"name": "List Check Details",
					"value": "List Check Details",
					"action": "List Check Details",
					"description": "List of Trusted Advisor check details by account related to the workload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/checks"
						}
					}
				},
				{
					"name": "List Check Summaries",
					"value": "List Check Summaries",
					"action": "List Check Summaries",
					"description": "List of Trusted Advisor checks summarized for all accounts related to the workload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/checkSummaries"
						}
					}
				},
				{
					"name": "List Lens Review Improvements",
					"value": "List Lens Review Improvements",
					"action": "List Lens Review Improvements",
					"description": "List lens review improvements.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/improvements"
						}
					}
				},
				{
					"name": "List Lens Reviews",
					"value": "List Lens Reviews",
					"action": "List Lens Reviews",
					"description": "List lens reviews for a particular workload.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews"
						}
					}
				},
				{
					"name": "List Lenses",
					"value": "List Lenses",
					"action": "List Lenses",
					"description": "List the available lenses.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/lenses"
						}
					}
				},
				{
					"name": "List Milestones",
					"value": "List Milestones",
					"action": "List Milestones",
					"description": "List all milestones for an existing workload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/milestonesSummaries"
						}
					}
				},
				{
					"name": "List Notifications",
					"value": "List Notifications",
					"action": "List Notifications",
					"description": "List lens notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notifications"
						}
					}
				},
				{
					"name": "List Share Invitations",
					"value": "List Share Invitations",
					"action": "List Share Invitations",
					"description": "List the workload invitations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/shareInvitations"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>List the tags for a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"WorkloadArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds one or more tags to the specified resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"WorkloadArn\"]}}"
						}
					}
				},
				{
					"name": "List Workloads",
					"value": "List Workloads",
					"action": "List Workloads",
					"description": "Paginated list of workloads.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/workloadsSummaries"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Deletes specified tags from a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note> <p>To specify multiple tags, use separate <b>tagKeys</b> parameters, for example:</p> <p> <code>DELETE /tags/WorkloadArn?tagKeys=key1&amp;tagKeys=key2</code> </p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"WorkloadArn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Global Settings",
					"value": "Update Global Settings",
					"action": "Update Global Settings",
					"description": "Updates whether the Amazon Web Services account is opted into organization sharing features.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/global-settings"
						}
					}
				},
				{
					"name": "Update Share Invitation",
					"value": "Update Share Invitation",
					"action": "Update Share Invitation",
					"description": "<p>Update a workload or custom lens share invitation.</p> <note> <p>This API operation can be called independently of any resource. Previous documentation implied that a workload ARN must be specified.</p> </note>",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/shareInvitations/{{$parameter[\"ShareInvitationId\"]}}"
						}
					}
				},
				{
					"name": "Update Workload Share",
					"value": "Update Workload Share",
					"action": "Update Workload Share",
					"description": "Update a workload share.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/shares/{{$parameter[\"ShareId\"]}}"
						}
					}
				},
				{
					"name": "Upgrade Lens Review",
					"value": "Upgrade Lens Review",
					"action": "Upgrade Lens Review",
					"description": "Upgrade lens review for a particular workload.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/workloads/{{$parameter[\"WorkloadId\"]}}/lensReviews/{{$parameter[\"LensAlias\"]}}/upgrade"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}/associateLenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lenses"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lenses"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lens Aliases",
			"name": "LensAliases",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>",
			"routing": {
				"send": {
					"property": "LensAliases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lenses"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lenses"
					]
				}
			}
		},
		{
			"displayName": "POST /lenses/{LensAlias}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shared With",
			"name": "SharedWith",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.",
			"routing": {
				"send": {
					"property": "SharedWith",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Share"
					]
				}
			}
		},
		{
			"displayName": "GET /lenses/{LensAlias}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Shared With Prefix",
			"name": "SharedWithPrefix",
			"description": "The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the lens is shared.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SharedWithPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "",
			"default": "ACCEPTED",
			"type": "options",
			"options": [
				{
					"name": "ACCEPTED",
					"value": "ACCEPTED"
				},
				{
					"name": "REJECTED",
					"value": "REJECTED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "REVOKED",
					"value": "REVOKED"
				},
				{
					"name": "EXPIRED",
					"value": "EXPIRED"
				},
				{
					"name": "ASSOCIATING",
					"value": "ASSOCIATING"
				},
				{
					"name": "ASSOCIATED",
					"value": "ASSOCIATED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /lenses/{LensAlias}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lens Version",
			"name": "LensVersion",
			"type": "string",
			"default": "",
			"description": "The version of the lens being created.",
			"routing": {
				"send": {
					"property": "LensVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"displayName": "Is Major Version",
			"name": "IsMajorVersion",
			"type": "boolean",
			"default": true,
			"description": "Set to true if this new major lens version.",
			"routing": {
				"send": {
					"property": "IsMajorVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Lens Version"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads/{WorkloadId}/milestones",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Milestone"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Milestone"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Milestone Name",
			"name": "MilestoneName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>",
			"routing": {
				"send": {
					"property": "MilestoneName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Milestone"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Milestone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Milestone"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workload Name",
			"name": "WorkloadName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>",
			"routing": {
				"send": {
					"property": "WorkloadName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description for the workload.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Environment",
			"name": "Environment",
			"type": "options",
			"default": "PRODUCTION",
			"description": "The environment for the workload.",
			"options": [
				{
					"name": "PRODUCTION",
					"value": "PRODUCTION"
				},
				{
					"name": "PREPRODUCTION",
					"value": "PREPRODUCTION"
				}
			],
			"routing": {
				"send": {
					"property": "Environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Account Ids",
			"name": "AccountIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of Amazon Web Services account IDs associated with the workload.",
			"routing": {
				"send": {
					"property": "AccountIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "AWS Regions",
			"name": "AwsRegions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.",
			"routing": {
				"send": {
					"property": "AwsRegions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Non AWS Regions",
			"name": "NonAwsRegions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The list of non-Amazon Web Services Regions associated with the workload.",
			"routing": {
				"send": {
					"property": "NonAwsRegions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Pillar Priorities",
			"name": "PillarPriorities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.",
			"routing": {
				"send": {
					"property": "PillarPriorities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Architectural Design",
			"name": "ArchitecturalDesign",
			"type": "string",
			"default": "",
			"description": "The URL of the architectural design for the workload.",
			"routing": {
				"send": {
					"property": "ArchitecturalDesign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Review Owner",
			"name": "ReviewOwner",
			"type": "string",
			"default": "",
			"description": "The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.",
			"routing": {
				"send": {
					"property": "ReviewOwner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Industry Type",
			"name": "IndustryType",
			"type": "string",
			"default": "",
			"description": "<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "IndustryType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Industry",
			"name": "Industry",
			"type": "string",
			"default": "",
			"description": "The industry for the workload.",
			"routing": {
				"send": {
					"property": "Industry",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lenses",
			"name": "Lenses",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.",
			"routing": {
				"send": {
					"property": "Lenses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Notes",
			"name": "Notes",
			"type": "string",
			"default": "",
			"description": "The notes associated with the workload.",
			"routing": {
				"send": {
					"property": "Notes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags to be associated with the workload.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Discovery Config",
			"name": "DiscoveryConfig",
			"type": "json",
			"default": "{}",
			"description": "Discovery configuration associated to the workload.",
			"routing": {
				"send": {
					"property": "DiscoveryConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Applications",
			"name": "Applications",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of AppRegistry application ARNs associated to the workload.",
			"routing": {
				"send": {
					"property": "Applications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads/{WorkloadId}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shared With",
			"name": "SharedWith",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.",
			"routing": {
				"send": {
					"property": "SharedWith",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permission Type",
			"name": "PermissionType",
			"type": "options",
			"default": "READONLY",
			"description": "Permission granted on a workload share.",
			"options": [
				{
					"name": "READONLY",
					"value": "READONLY"
				},
				{
					"name": "CONTRIBUTOR",
					"value": "CONTRIBUTOR"
				}
			],
			"routing": {
				"send": {
					"property": "PermissionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Workload Share"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Shared With Prefix",
			"name": "SharedWithPrefix",
			"description": "The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SharedWithPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "",
			"default": "ACCEPTED",
			"type": "options",
			"options": [
				{
					"name": "ACCEPTED",
					"value": "ACCEPTED"
				},
				{
					"name": "REJECTED",
					"value": "REJECTED"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "REVOKED",
					"value": "REVOKED"
				},
				{
					"name": "EXPIRED",
					"value": "EXPIRED"
				},
				{
					"name": "ASSOCIATING",
					"value": "ASSOCIATING"
				},
				{
					"name": "ASSOCIATED",
					"value": "ASSOCIATED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workload Shares"
					]
				}
			}
		},
		{
			"displayName": "DELETE /lenses/{LensAlias}#ClientRequestToken&LensStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Status",
			"name": "LensStatus",
			"required": true,
			"description": "The status of the lens to be deleted.",
			"default": "ALL",
			"type": "options",
			"options": [
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "PUBLISHED",
					"value": "PUBLISHED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "LensStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens"
					]
				}
			}
		},
		{
			"displayName": "DELETE /lenses/{LensAlias}/shares/{ShareId}#ClientRequestToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Share ID",
			"name": "ShareId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lens Share"
					]
				}
			}
		},
		{
			"displayName": "DELETE /workloads/{WorkloadId}#ClientRequestToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload"
					]
				}
			}
		},
		{
			"displayName": "DELETE /workloads/{WorkloadId}/shares/{ShareId}#ClientRequestToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Share ID",
			"name": "ShareId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ClientRequestToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Workload Share"
					]
				}
			}
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}/disassociateLenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lenses"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lenses"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lens Aliases",
			"name": "LensAliases",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>",
			"routing": {
				"send": {
					"property": "LensAliases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lenses"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lenses"
					]
				}
			}
		},
		{
			"displayName": "GET /lenses/{LensAlias}/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Version",
			"name": "LensVersion",
			"description": "The lens version to be exported.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LensVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Lens"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Lens"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "Question ID",
			"name": "QuestionId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Answer"
					]
				}
			}
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Question ID",
			"name": "QuestionId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Selected Choices",
			"name": "SelectedChoices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>",
			"routing": {
				"send": {
					"property": "SelectedChoices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Choice Updates",
			"name": "ChoiceUpdates",
			"type": "json",
			"default": "{}",
			"description": "A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.",
			"routing": {
				"send": {
					"property": "ChoiceUpdates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Notes",
			"name": "Notes",
			"type": "string",
			"default": "",
			"description": "The notes associated with the workload.",
			"routing": {
				"send": {
					"property": "Notes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Is Applicable",
			"name": "IsApplicable",
			"type": "boolean",
			"default": true,
			"description": "Defines whether this question is applicable to a lens review.",
			"routing": {
				"send": {
					"property": "IsApplicable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "Reason",
			"type": "options",
			"default": "OUT_OF_SCOPE",
			"description": "The reason why a question is not applicable to your workload.",
			"options": [
				{
					"name": "OUT OF SCOPE",
					"value": "OUT_OF_SCOPE"
				},
				{
					"name": "BUSINESS PRIORITIES",
					"value": "BUSINESS_PRIORITIES"
				},
				{
					"name": "ARCHITECTURE CONSTRAINTS",
					"value": "ARCHITECTURE_CONSTRAINTS"
				},
				{
					"name": "OTHER",
					"value": "OTHER"
				},
				{
					"name": "NONE",
					"value": "NONE"
				}
			],
			"routing": {
				"send": {
					"property": "Reason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Answer"
					]
				}
			}
		},
		{
			"displayName": "GET /consolidatedReport#Format",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "Format",
			"required": true,
			"description": "<p>The format of the consolidated report.</p> <p>For <code>PDF</code>, <code>Base64String</code> is returned. For <code>JSON</code>, <code>Metrics</code> is returned.</p>",
			"default": "PDF",
			"type": "options",
			"options": [
				{
					"name": "PDF",
					"value": "PDF"
				},
				{
					"name": "JSON",
					"value": "JSON"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "Include Shared Resources",
			"name": "IncludeSharedResources",
			"description": "Set to <code>true</code> to have shared resources included in the report.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeSharedResources",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Consolidated Report"
					]
				}
			}
		},
		{
			"displayName": "GET /lenses/{LensAlias}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Version",
			"name": "LensVersion",
			"description": "The lens version to be retrieved.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LensVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews/{LensAlias}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review"
					]
				}
			}
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}/lensReviews/{LensAlias}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Lens Notes",
			"name": "LensNotes",
			"type": "string",
			"default": "",
			"description": "The notes associated with the workload.",
			"routing": {
				"send": {
					"property": "LensNotes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Pillar Notes",
			"name": "PillarNotes",
			"type": "json",
			"default": "{}",
			"description": "List of pillar notes of a lens review in a workload.",
			"routing": {
				"send": {
					"property": "PillarNotes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Lens Review"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews/{LensAlias}/report",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review Report"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review Report"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review Report"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review Report"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Review Report"
					]
				}
			}
		},
		{
			"displayName": "GET /lenses/{LensAlias}/versionDifference",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Version Difference"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Version Difference"
					]
				}
			}
		},
		{
			"displayName": "Base Lens Version",
			"name": "BaseLensVersion",
			"description": "The base version of the lens.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "BaseLensVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Version Difference"
					]
				}
			}
		},
		{
			"displayName": "Target Lens Version",
			"name": "TargetLensVersion",
			"description": "The lens version to target a difference for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TargetLensVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Version Difference"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lens Version Difference"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/milestones/{MilestoneNumber}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Milestone"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Milestone"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"required": true,
			"description": "",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Milestone"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Milestone"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workload"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Workload"
					]
				}
			}
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Workload Name",
			"name": "WorkloadName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>",
			"routing": {
				"send": {
					"property": "WorkloadName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description for the workload.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "Environment",
			"type": "options",
			"default": "PRODUCTION",
			"description": "The environment for the workload.",
			"options": [
				{
					"name": "PRODUCTION",
					"value": "PRODUCTION"
				},
				{
					"name": "PREPRODUCTION",
					"value": "PREPRODUCTION"
				}
			],
			"routing": {
				"send": {
					"property": "Environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Account Ids",
			"name": "AccountIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of Amazon Web Services account IDs associated with the workload.",
			"routing": {
				"send": {
					"property": "AccountIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "AWS Regions",
			"name": "AwsRegions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.",
			"routing": {
				"send": {
					"property": "AwsRegions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Non AWS Regions",
			"name": "NonAwsRegions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The list of non-Amazon Web Services Regions associated with the workload.",
			"routing": {
				"send": {
					"property": "NonAwsRegions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Pillar Priorities",
			"name": "PillarPriorities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.",
			"routing": {
				"send": {
					"property": "PillarPriorities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Architectural Design",
			"name": "ArchitecturalDesign",
			"type": "string",
			"default": "",
			"description": "The URL of the architectural design for the workload.",
			"routing": {
				"send": {
					"property": "ArchitecturalDesign",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Review Owner",
			"name": "ReviewOwner",
			"type": "string",
			"default": "",
			"description": "The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.",
			"routing": {
				"send": {
					"property": "ReviewOwner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Is Review Owner Update Acknowledged",
			"name": "IsReviewOwnerUpdateAcknowledged",
			"type": "boolean",
			"default": true,
			"description": "<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>",
			"routing": {
				"send": {
					"property": "IsReviewOwnerUpdateAcknowledged",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Industry Type",
			"name": "IndustryType",
			"type": "string",
			"default": "",
			"description": "<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "IndustryType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Industry",
			"name": "Industry",
			"type": "string",
			"default": "",
			"description": "The industry for the workload.",
			"routing": {
				"send": {
					"property": "Industry",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Notes",
			"name": "Notes",
			"type": "string",
			"default": "",
			"description": "The notes associated with the workload.",
			"routing": {
				"send": {
					"property": "Notes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Improvement Status",
			"name": "ImprovementStatus",
			"type": "options",
			"default": "NOT_APPLICABLE",
			"description": "The improvement status for a workload.",
			"options": [
				{
					"name": "NOT APPLICABLE",
					"value": "NOT_APPLICABLE"
				},
				{
					"name": "NOT STARTED",
					"value": "NOT_STARTED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "COMPLETE",
					"value": "COMPLETE"
				},
				{
					"name": "RISK ACKNOWLEDGED",
					"value": "RISK_ACKNOWLEDGED"
				}
			],
			"routing": {
				"send": {
					"property": "ImprovementStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Discovery Config",
			"name": "DiscoveryConfig",
			"type": "json",
			"default": "{}",
			"description": "Discovery configuration associated to the workload.",
			"routing": {
				"send": {
					"property": "DiscoveryConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Applications",
			"name": "Applications",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of AppRegistry application ARNs to associate to the workload.",
			"routing": {
				"send": {
					"property": "Applications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload"
					]
				}
			}
		},
		{
			"displayName": "PUT /importLens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"type": "string",
			"default": "",
			"description": "<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>",
			"routing": {
				"send": {
					"property": "LensAlias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "JSON String",
			"name": "JSONString",
			"type": "string",
			"default": "",
			"description": "The JSON representation of a lens.",
			"routing": {
				"send": {
					"property": "JSONString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "Tags to associate to a lens.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Lens"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews/{LensAlias}/answers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Pillar ID",
			"name": "PillarId",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PillarId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Answers"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads/{WorkloadId}/checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for this request.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lens Arn",
			"name": "LensArn",
			"type": "string",
			"default": "",
			"description": "Well-Architected Lens ARN.",
			"routing": {
				"send": {
					"property": "LensArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pillar ID",
			"name": "PillarId",
			"type": "string",
			"default": "",
			"description": "<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>",
			"routing": {
				"send": {
					"property": "PillarId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Question ID",
			"name": "QuestionId",
			"type": "string",
			"default": "",
			"description": "The ID of the question.",
			"routing": {
				"send": {
					"property": "QuestionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Choice ID",
			"name": "ChoiceId",
			"type": "string",
			"default": "",
			"description": "The ID of a choice.",
			"routing": {
				"send": {
					"property": "ChoiceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Details"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads/{WorkloadId}/checkSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for this request.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lens Arn",
			"name": "LensArn",
			"type": "string",
			"default": "",
			"description": "Well-Architected Lens ARN.",
			"routing": {
				"send": {
					"property": "LensArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pillar ID",
			"name": "PillarId",
			"type": "string",
			"default": "",
			"description": "<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>",
			"routing": {
				"send": {
					"property": "PillarId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Question ID",
			"name": "QuestionId",
			"type": "string",
			"default": "",
			"description": "The ID of the question.",
			"routing": {
				"send": {
					"property": "QuestionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Choice ID",
			"name": "ChoiceId",
			"type": "string",
			"default": "",
			"description": "The ID of a choice.",
			"routing": {
				"send": {
					"property": "ChoiceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Check Summaries"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews/{LensAlias}/improvements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Pillar ID",
			"name": "PillarId",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PillarId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Review Improvements"
					]
				}
			}
		},
		{
			"displayName": "GET /workloads/{WorkloadId}/lensReviews",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "Milestone Number",
			"name": "MilestoneNumber",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MilestoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lens Reviews"
					]
				}
			}
		},
		{
			"displayName": "GET /lenses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Lens Type",
			"name": "LensType",
			"description": "The type of lenses to be returned.",
			"default": "AWS_OFFICIAL",
			"type": "options",
			"options": [
				{
					"name": "AWS OFFICIAL",
					"value": "AWS_OFFICIAL"
				},
				{
					"name": "CUSTOM SHARED",
					"value": "CUSTOM_SHARED"
				},
				{
					"name": "CUSTOM SELF",
					"value": "CUSTOM_SELF"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "LensType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Lens Status",
			"name": "LensStatus",
			"description": "The status of lenses to be returned.",
			"default": "ALL",
			"type": "options",
			"options": [
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "PUBLISHED",
					"value": "PUBLISHED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "LensStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Lens Name",
			"name": "LensName",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LensName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lenses"
					]
				}
			}
		},
		{
			"displayName": "POST /workloads/{WorkloadId}/milestonesSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for this request.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Milestones"
					]
				}
			}
		},
		{
			"displayName": "POST /notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"type": "string",
			"default": "",
			"description": "The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.",
			"routing": {
				"send": {
					"property": "WorkloadId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for this request.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Notifications"
					]
				}
			}
		},
		{
			"displayName": "GET /shareInvitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Workload Name Prefix",
			"name": "WorkloadNamePrefix",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "WorkloadNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Lens Name Prefix",
			"name": "LensNamePrefix",
			"description": "An optional string added to the beginning of each lens name returned in the results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "LensNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Share Resource Type",
			"name": "ShareResourceType",
			"description": "The type of share invitations to be returned.",
			"default": "WORKLOAD",
			"type": "options",
			"options": [
				{
					"name": "WORKLOAD",
					"value": "WORKLOAD"
				},
				{
					"name": "LENS",
					"value": "LENS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "ShareResourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to return for this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Share Invitations"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{WorkloadArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Workload Arn",
			"name": "WorkloadArn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{WorkloadArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Workload Arn",
			"name": "WorkloadArn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags for the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /workloadsSummaries",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Workload Name Prefix",
			"name": "WorkloadNamePrefix",
			"type": "string",
			"default": "",
			"description": "An optional string added to the beginning of each workload name returned in the results.",
			"routing": {
				"send": {
					"property": "WorkloadNamePrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return for this request.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Workloads"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{WorkloadArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Workload Arn",
			"name": "WorkloadArn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "A list of tag keys. Existing tags of the resource whose keys are members of this list are removed from the resource.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "PATCH /global-settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Global Settings"
					]
				}
			}
		},
		{
			"displayName": "Organization Sharing Status",
			"name": "OrganizationSharingStatus",
			"type": "options",
			"default": "ENABLED",
			"description": "The status of organization sharing settings.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "OrganizationSharingStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Global Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Global Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /shareInvitations/{ShareInvitationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Share Invitation"
					]
				}
			}
		},
		{
			"displayName": "Share Invitation ID",
			"name": "ShareInvitationId",
			"required": true,
			"description": "The ID assigned to the share invitation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Share Invitation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Share Invitation Action",
			"name": "ShareInvitationAction",
			"type": "options",
			"default": "ACCEPT",
			"description": "Share invitation action taken by contributor.",
			"options": [
				{
					"name": "ACCEPT",
					"value": "ACCEPT"
				},
				{
					"name": "REJECT",
					"value": "REJECT"
				}
			],
			"routing": {
				"send": {
					"property": "ShareInvitationAction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Share Invitation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Share Invitation"
					]
				}
			}
		},
		{
			"displayName": "PATCH /workloads/{WorkloadId}/shares/{ShareId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Share ID",
			"name": "ShareId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permission Type",
			"name": "PermissionType",
			"type": "options",
			"default": "READONLY",
			"description": "Permission granted on a workload share.",
			"options": [
				{
					"name": "READONLY",
					"value": "READONLY"
				},
				{
					"name": "CONTRIBUTOR",
					"value": "CONTRIBUTOR"
				}
			],
			"routing": {
				"send": {
					"property": "PermissionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Workload Share"
					]
				}
			}
		},
		{
			"displayName": "PUT /workloads/{WorkloadId}/lensReviews/{LensAlias}/upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Workload ID",
			"name": "WorkloadId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Lens Alias",
			"name": "LensAlias",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Milestone Name",
			"name": "MilestoneName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>",
			"routing": {
				"send": {
					"property": "MilestoneName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "ClientRequestToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>",
			"routing": {
				"send": {
					"property": "ClientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Lens Review"
					]
				}
			}
		},
];
