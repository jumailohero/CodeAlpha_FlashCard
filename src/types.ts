/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
  createdAt: number;
}

export type FilterCategory = 'All' | string;
