/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { Config } from '../config/config.js';
import { BaseTool, Icon, ToolResult } from './tools.js';
import { Type } from '@google/genai';

export class GetThinkingBudgetTool extends BaseTool<
  Record<string, never>,
  ToolResult
> {
  static readonly Name = 'getThinkingBudget';

  constructor(private readonly config: Config) {
    super(
      GetThinkingBudgetTool.Name,
      'Get Thinking Budget',
      'Gets the current thinking budget for the model in tokens.',
      Icon.LightBulb,
      {
        properties: {},
        required: [],
        type: Type.OBJECT,
      },
    );
  }

  async execute(): Promise<ToolResult> {
    const budget = this.config.getThinkingBudget();
    const result = `The current thinking budget is ${budget} tokens.`;
    return {
      llmContent: result,
      returnDisplay: result,
    };
  }
}
