'use server';

/**
 * @fileOverview Verifies the authenticity of Aadhaar cards using AI.
 *
 * - verifyAadhaarAuthenticity - A function that handles the Aadhaar card authenticity verification process.
 * - VerifyAadhaarAuthenticityInput - The input type for the verifyAadhaarAuthenticity function.
 * - VerifyAadhaarAuthenticityOutput - The return type for the verifyAadhaarAuthenticity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyAadhaarAuthenticityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an Aadhaar card, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VerifyAadhaarAuthenticityInput = z.infer<typeof VerifyAadhaarAuthenticityInputSchema>;

const VerifyAadhaarAuthenticityOutputSchema = z.object({
  isAuthentic: z
    .boolean()
    .describe('Whether or not the Aadhaar card is authentic.'),
  confidenceScore: z
    .number()
    .describe(
      'A score between 0 and 1 indicating the confidence level of the authenticity verification.'
    ),
  reason: z
    .string()
    .describe('The reasoning behind the authenticity determination.'),
  extractedInfo: z.object({
      name: z.string().optional().describe("The name extracted from the Aadhaar card."),
      aadhaarNumber: z.string().optional().describe("The Aadhaar number extracted from the card."),
      dob: z.string().optional().describe("The date of birth extracted from the card."),
      gender: z.string().optional().describe("The gender extracted from the card."),
  }).describe("Information extracted from the Aadhaar card.")
});
export type VerifyAadhaarAuthenticityOutput = z.infer<
  typeof VerifyAadhaarAuthenticityOutputSchema
>;

export async function verifyAadhaarAuthenticity(
  input: VerifyAadhaarAuthenticityInput
): Promise<VerifyAadhaarAuthenticityOutput> {
  return verifyAadhaarAuthenticityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyAadhaarAuthenticityPrompt',
  input: {schema: VerifyAadhaarAuthenticityInputSchema},
  output: {schema: VerifyAadhaarAuthenticityOutputSchema},
  prompt: `You are an AI expert in verifying the authenticity of Indian Aadhaar cards.

You will receive a photo of a document. Your tasks are:
1.  Determine if the document is an authentic Aadhaar card. Look for specific security features, layout, and typical information present on an Aadhaar card.
2.  Extract key information: Name, Aadhaar Number, Date of Birth, and Gender. If any information is not clearly visible, leave the field empty.
3.  Provide a confidence score (0 to 1) for authenticity.
4.  Provide a clear reason for your determination, mentioning which features support or contradict authenticity.

Photo: {{media url=photoDataUri}}`,
});

const verifyAadhaarAuthenticityFlow = ai.defineFlow(
  {
    name: 'verifyAadhaarAuthenticityFlow',
    inputSchema: VerifyAadhaarAuthenticityInputSchema,
    outputSchema: VerifyAadhaarAuthenticityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
