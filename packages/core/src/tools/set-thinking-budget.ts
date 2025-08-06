/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { Config } from '../config/config.js';
import { BaseTool, Icon, ToolResult } from './tools.js';
import { Type } from '@google/genai';

export interface SetThinkingBudgetToolParams {
  budget: number;
}

export class SetThinkingBudgetTool extends BaseTool<
  SetThinkingBudgetToolParams,
  ToolResult
> {
  static readonly Name = 'setThinkingBudget';

  constructor(private readonly config: Config) {
    super(
      SetThinkingBudgetTool.Name,
      'Set Thinking Budget',
      'Sets the thinking budget for the model in tokens.',
      Icon.LightBulb,
      {
        properties: {
          budget: {
            description:
              'The new thinking budget to set in tokens. Use -1 for dynamic.',
            type: Type.NUMBER,
          },
        },
        required: ['budget'],
        type: Type.OBJECT,
      },
    );
  }

  async execute(params: SetThinkingBudgetToolParams): Promise<ToolResult> {
    this.config.setThinkingBudget(params.budget);
    const result = `Thinking budget set to ${params.budget} tokens.`;
    return {
      llmContent: result,
      returnDisplay: result,
    };
  }
}
