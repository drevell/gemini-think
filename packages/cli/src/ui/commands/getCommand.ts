/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  type CommandContext,
  type SlashCommand,
  type SlashCommandActionReturn,
  CommandKind,
} from './types.js';

export const getCommand: SlashCommand = {
  name: 'get',
  description: 'Get a configuration value.',
  kind: CommandKind.BUILT_IN,
  subCommands: [
    {
      name: 'thinking-budget',
      description: 'Get the current thinking budget for the model in tokens.',
      kind: CommandKind.BUILT_IN,
      action: async (
        context: CommandContext,
      ): Promise<SlashCommandActionReturn> => {
        const budget = context.services.config?.getThinkingBudget();
        return {
          type: 'message',
          messageType: 'info',
          content: `The current thinking budget is ${budget} tokens.`,
        };
      },
    },
  ],
};
