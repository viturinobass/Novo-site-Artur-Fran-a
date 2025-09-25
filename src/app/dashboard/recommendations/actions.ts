'use server';

import {
  personalizedClassRecommendations,
  type PersonalizedClassRecommendationsOutput,
} from '@/ai/flows/personalized-class-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  interests: z.string().min(5, 'Por favor, descreva seus interesses.'),
  pastActivity: z
    .string()
    .min(5, 'Por favor, descreva suas atividades recentes.'),
});

export type FormState = {
  message: string;
  recommendations?: PersonalizedClassRecommendationsOutput['recommendations'];
  fields?: Record<string, string>;
  issues?: string[];
};

export async function getRecommendations(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = formSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: 'Formulário inválido.',
      fields: {
        interests: parsed.error.flatten().fieldErrors.interests?.[0] ?? '',
        pastActivity: parsed.error.flatten().fieldErrors.pastActivity?.[0] ?? '',
      },
      issues,
    };
  }

  try {
    const result = await personalizedClassRecommendations({
      studentId: 'student-123', // Dummy student ID
      ...parsed.data,
    });

    if (result.recommendations && result.recommendations.length > 0) {
      return {
        message: 'Aqui estão suas recomendações!',
        recommendations: result.recommendations,
      };
    } else {
      return {
        message: 'Não foi possível gerar recomendações. Tente ser mais específico.',
      };
    }
  } catch (e) {
    console.error(e);
    return {
      message: 'Ocorreu um erro ao buscar recomendações. Por favor, tente novamente mais tarde.',
    };
  }
}
