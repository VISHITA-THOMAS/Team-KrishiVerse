'use server';
/**
 * @fileOverview This file imports all the Genkit flows that are used in the application.
 * It is used by the Genkit development server to register the flows.
 */

import {config} from 'dotenv';
config();

import '@/ai/flows/verify-land-doc-authenticity.ts';
import '@/ai/flows/verify-aadhaar-authenticity.ts';
import '@/ai/flows/validate-farm-crop-context.ts';
import '@/ai/flows/generate-sustainable-tips.ts';
