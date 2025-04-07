import { Type } from "@google/genai";

export const GeminiSchemaConfig = {
    slide: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    'slide_title': {
                        type: Type.STRING,
                        description: 'Title of the slide',
                        nullable: false,
                    },
                    'slide_context': {
                        type: Type.STRING,
                        description: 'Context of the slide',
                        nullable: false,
                    },
                    'slide_instructions': {
                        type: Type.STRING,
                        description: 'Instructions for the slide',
                        nullable: false,
                    },
                    'presentation_context': {
                        type: Type.STRING,
                        description: 'Context of the presentation',
                        nullable: false
                    }
                },
                required: ['slide_title', 'slide_context', 'slide_instructions', 'presentation_context'],
            },
        },
    },
    context: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    'presentation_title': {
                        type: Type.STRING,
                        description: 'Title of the presentation',
                        nullable: false,
                    },
                    'raw_context': {
                        type: Type.STRING,
                        description: 'Context of the presentation',
                        nullable: false,
                    },
                    'presentation_instructions': {
                        type: Type.STRING,
                        description: 'Instructions for the presentation',
                        nullable: false,
                    },
                    'goal_of_presentation': {
                        type: Type.STRING,
                        description: 'Goal of the presentation',
                        nullable: false
                    },
                    'audience_and_location': {
                        type: Type.STRING,
                        description: 'Audience and location of the presentation',
                        nullable: false
                    },
                    'audience_familarity': {
                        type: Type.STRING,
                        description: 'Audience familarity of the topic',
                        nullable: false
                    },
                    "sample_text": {
                        type: Type.STRING,
                        description: 'Sample text for calibration',
                        nullable: false
                    },
                    'tone_type': {
                        type: Type.STRING,
                        description: 'Tone type of the presentation, it can be anything from "CUSTOM", "DEFAULT", "PROFESIONAL", "CASUAL", "PERSUASIVE", "INSPIRATIONAL", "EDUCATIONAL", "NARRATIVE", "AUTHORITATIVE", "TECHNICAL", "EMPATHETIC","CUSTOM_TONE"',
                        nullable: false
                    },
                    'tone_instructions': {
                        type: Type.STRING,
                        description: 'Tone instructions for the presentation. It is only required when the tone_type is set to CUSTOM',
                        nullable: true
                    }
                },
                required: ['presentation_title', 'raw_context', 'presentation_instructions', 'goal_of_presentation', 'audience_and_location', 'audience_familarity', 'sample_text', 'tone_type'],
            },
        },
    },
    imagesFromUrls: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    'image_url': {
                        type: Type.STRING,
                        description: 'Image URL',
                        nullable: false,
                    },
                    'image_name': {
                        type: Type.STRING,
                        description: 'Image Name',
                        nullable: false,
                    },
                },
                required: ['image_url', 'image_name'],
            },
        }
    },
    speechSchema: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    'speech': {
                        type: Type.STRING,
                        description: 'Speech for the slide',
                        nullable: false,
                    }
                },
                required: ['speech'],
            },
        }
    }
}