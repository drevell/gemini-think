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

export const setCommand: SlashCommand = {
  name: 'set',
  description: 'Set a configuration value.',
  kind: CommandKind.BUILT_IN,
  subCommands: [
    {
      name: 'thinking-budget',
      description: 'Set the thinking budget for the model in tokens.',
      kind: CommandKind.BUILT_IN,
      action: async (
        context: CommandContext,
        args: string,
      ): Promise<SlashCommandActionReturn> => {
        const value = parseInt(args, 10);
        if (isNaN(value) || value < 0) {
          return {
            type: 'message',
            messageType: 'error',
            content:
              'Invalid value for thinking-budget. Must be a non-negative number.',
          };
        }
        context.services.config?.setThinkingBudget(value);
        return {
          type: 'message',
          messageType: 'info',
          content: `Thinking budget set to ${value} tokens.`,
        };
      },
    },
  ],
};
