import { OpenAI } from 'openai';
import type { FromLanguage, Language } from '../types.d';
import { SUPPORTED_LANGUAGES } from '../constants';

//NO PUBLICAR ESTO O SE COLARA LA API KEY EN UN CLIENTE
//ESTO ES SOLO POR EL CURSO DE REACT Y TYPESCRIPT
//SE DEBE CREAR UNA API PARA ESTO EN BACKEND
const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

const openai = new OpenAI({
    apiKey: apiKey,
    baseURL: 'https://api.groq.com/openai/v1',
    dangerouslyAllowBrowser: true
})

export async function traslate({
    fromLanguage,
    toLanguage,
    text
}: {
    fromLanguage: FromLanguage,
    toLanguage: Language,
    text: string
}) {
    const fromCode = fromLanguage === 'auto'
        ? 'auto'
        : SUPPORTED_LANGUAGES[fromLanguage]

    const toCode = SUPPORTED_LANGUAGES[toLanguage]

    const messages = [
        {
            role: 'system' as const,
            content: `You are an AI that translates text.
            You receive a text from the user. Do not answer, just translate it.
            The original language is surrounded by {{ and }}.
            You can also receive {{auto}}, which means you have to detect the language.
            The language you translate to is surrounded by [[ and ]].`
        },
        {
            role: 'user' as const,
            content: `Translate from {{${fromCode}}} to [[${toCode}]]: ${text}`
        }
    ]

    const completion = await openai.chat.completions.create({
        model: 'openai/gpt-oss-20b',
        messages: [...messages,
        {
            role: 'user',
            content: `${text} {{${fromCode}}  [[${toCode}]]`
        }
        ]
    })

    return completion.choices[0]?.message?.content ?? ''
}