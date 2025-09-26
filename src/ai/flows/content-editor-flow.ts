
// src/ai/flows/content-editor-flow.ts
'use server';
/**
 * @fileOverview Flow for reading and writing JSON content files.
 *
 * This file provides server-side functions to interact with the
 * filesystem to get and update the content of the website.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { promises as fs } from 'fs';
import path from 'path';
import { HomePage } from '@/lib/entities';

// Define a schema for the content being updated. For now, it's generic.
// We can make this more specific later if needed.
const HomePageSchema = z.object({
  heroTitle: z.string(),
  heroSubtitle: z.string(),
  heroImageUrl: z.string().optional(),
  benefits: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ).optional(),
  testimonials: z.array(
    z.object({
      name: z.string(),
      text: z.string(),
      avatar: z.string().optional(),
    })
  ).optional(),
  about: z.object({
      title: z.string(),
      description: z.string(),
      closing: z.string(),
      cta: z.string(),
      aboutImageUrl: z.string().optional(),
  }).optional(),
  classes: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
  featuredClasses: z.array(
    z.object({
      id: z.number(),
      title: z.string(),
      description: z.string(),
      price: z.string(),
      imageUrl: z.string(),
    })
  ).optional(),
    cta: z.object({
        title: z.string(),
        description: z.string(),
    }).optional(),
});

// Helper to get the full path to the content file
const getFilePath = (fileName: string) => {
  // Important: Ensure the path is relative to the project root.
  // process.cwd() gives the root of the project.
  return path.join(process.cwd(), 'src', 'content', fileName);
};

/**
 * Reads and returns the content of the home.json file.
 */
export async function getHomePageContent(): Promise<HomePage> {
    return getHomePageContentFlow();
}

const getHomePageContentFlow = ai.defineFlow(
  {
    name: 'getHomePageContentFlow',
    outputSchema: HomePageSchema,
  },
  async () => {
    try {
      const filePath = getFilePath('home.json');
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const jsonData = JSON.parse(fileContent);
      return jsonData;
    } catch (error) {
      console.error('Error reading home.json:', error);
      throw new Error('Could not read content file.');
    }
  }
);


/**
 * Updates the content of the home.json file.
 * @param newContent The new HomePage object to save.
 */
export async function updateHomePageContent(newContent: HomePage): Promise<{ success: boolean }> {
  return updateHomePageContentFlow(newContent);
}

const updateHomePageContentFlow = ai.defineFlow(
  {
    name: 'updateHomePageContentFlow',
    inputSchema: HomePageSchema,
    outputSchema: z.object({ success: z.boolean() }),
  },
  async (newContent) => {
    try {
      const filePath = getFilePath('home.json');
      
      const existingFileContent = await fs.readFile(filePath, 'utf-8');
      const existingJson = JSON.parse(existingFileContent);
      
      const updatedJson = {
        ...existingJson,
        ...newContent
      };

      await fs.writeFile(filePath, JSON.stringify(updatedJson, null, 2), 'utf-8');
      return { success: true };
    } catch (error) {
      console.error('Error writing to home.json:', error);
      throw new Error('Could not write to content file.');
    }
  }
);
