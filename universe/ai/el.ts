import axios from "axios";

const TextToSpeech = async (text: string) => {
    try {
        const response = await axios.post(
            `https://api.elevenlabs.io/v1/text-to-speech/${String(process.env.ELEVEN_VOICE_ID)}?output_format=mp3_44100_128`,
            {
                text,
                model_id: 'eleven_multilingual_v2',
            },
            {
                headers: {
                    'xi-api-key': String(process.env.ELEVEN_API_KEY),
                    'Content-Type': 'application/json',
                },
                responseType: 'arraybuffer'
            }
        );
        return response.data;
    } catch (error: any) {
        console.error('❌ Error generating speech:', error?.response?.data || error.message);
    }
};

export const eleven = {
    TextToSpeech
}