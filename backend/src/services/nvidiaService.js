const axios = require('axios');

async function generateWithNvidia(promptString, systemPrompt) {
    const apiKey = process.env.NVIDIA_API_KEY;
    if (!apiKey) throw new Error('NVIDIA API Key is missing. Check your .env file.');

    const endpoint = 'https://integrate.api.nvidia.com/v1/chat/completions';

    try {
        const response = await axios.post(endpoint, {
            model: 'meta/llama-3.1-8b-instruct',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: promptString }
            ],
            temperature: 0.1,
            max_tokens: 3500,
        }, {
            headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }
        });

        return response.data?.choices?.[0]?.message?.content || '';
    } catch (err) {
        throw new Error('NVIDIA API Error: ' + err.message);
    }
}

module.exports = { generateWithNvidia };
