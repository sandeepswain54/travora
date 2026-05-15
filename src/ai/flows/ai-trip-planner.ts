'use server';
/**
 * @fileOverview A Genkit flow for generating personalized travel itineraries.
 *
 * - createAITripPlan - A function that generates a personalized trip plan using AI.
 * - AITripPlannerInput - The input type for the createAITripPlan function.
 * - AITripPlannerOutput - The return type for the createAITripPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FoodRecommendationSchema = z.object({
  name: z.string().describe('The name of the food item or restaurant.'),
  type: z.string().describe('The type of cuisine or meal (e.g., "local", "fine dining", "street food").'),
  description: z.string().describe('A brief description of the food or dining experience.'),
});

const DailyPlanSchema = z.object({
  day: z.number().int().positive().describe('The day number of the trip.'),
  theme: z.string().describe('A brief theme or focus for the day.'),
  placesToVisit: z.array(z.string()).describe('A list of places to visit on this day.'),
  activities: z.array(z.string()).describe('A list of activities to do on this day.'),
  foodRecommendations: z.array(FoodRecommendationSchema).describe('Specific food recommendations for the day.'),
  estimatedDailyCost: z.string().describe('An estimated cost for the day (e.g., "$100-150").'),
});

const HotelRecommendationSchema = z.object({
  name: z.string().describe('The name of the recommended hotel.'),
  description: z.string().describe('A brief description of the hotel.'),
  pricePerNight: z.string().describe('Estimated price per night (e.g., "$150").'),
  starRating: z.number().int().min(1).max(5).describe('The star rating of the hotel.'),
});

const AITripPlannerInputSchema = z.object({
  budget: z.string().describe('The user\'s budget for the trip (e.g., "low", "medium", "high", or a specific amount like "$1000").'),
  destination: z.string().describe('The desired travel destination.'),
  numberOfDays: z.number().int().positive().describe('The number of days for the trip.'),
  travelType: z.string().describe('The type of travel (e.g., "adventure", "relaxing", "family-friendly", "solo", "luxury").'),
});
export type AITripPlannerInput = z.infer<typeof AITripPlannerInputSchema>;

const AITripPlannerOutputSchema = z.object({
  tripName: z.string().describe('A descriptive name for the generated trip plan.'),
  estimatedTotalCost: z.string().describe('An estimated total cost for the entire trip.'),
  dailyPlan: z.array(DailyPlanSchema).describe('A day-by-day breakdown of the itinerary.'),
  hotelRecommendation: HotelRecommendationSchema.describe('A suitable hotel recommendation for the trip.'),
});
export type AITripPlannerOutput = z.infer<typeof AITripPlannerOutputSchema>;

export async function createAITripPlan(input: AITripPlannerInput): Promise<AITripPlannerOutput> {
  return aiTripPlannerFlow(input);
}

const aiTripPlannerPrompt = ai.definePrompt({
  name: 'aiTripPlannerPrompt',
  input: { schema: AITripPlannerInputSchema },
  output: { schema: AITripPlannerOutputSchema },
  prompt: `You are an expert travel agent and AI trip planner. Your goal is to create a personalized, day-by-day travel itinerary based on the user's preferences.

Please generate a detailed trip plan in JSON format based on the following input:
Destination: {{{destination}}}
Number of Days: {{{numberOfDays}}}
Budget: {{{budget}}}
Travel Type: {{{travelType}}}

The itinerary should be creative, engaging, and provide practical suggestions. Ensure the output strictly adheres to the following JSON schema:

{{jsonSchema AITripPlannerOutputSchema}}

Make sure to include:
- A descriptive trip name.
- An estimated total cost for the entire trip.
- A daily breakdown for each of the {{{numberOfDays}}} days, including:
  - A theme for the day.
  - Places to visit.
  - Activities to do.
  - Specific food recommendations (dish name, type, and a short description).
  - An estimated daily cost.
- A single, suitable hotel recommendation for the entire trip, including its name, a brief description, estimated price per night, and star rating.

Focus on providing realistic and attractive options for the specified destination, budget, and travel type.
`,
});

const aiTripPlannerFlow = ai.defineFlow(
  {
    name: 'aiTripPlannerFlow',
    inputSchema: AITripPlannerInputSchema,
    outputSchema: AITripPlannerOutputSchema,
  },
  async (input) => {
    const {output} = await aiTripPlannerPrompt(input);
    if (!output) {
      throw new Error('Failed to generate trip plan.');
    }
    return output;
  }
);
