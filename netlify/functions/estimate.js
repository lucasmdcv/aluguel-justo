// netlify/functions/estimate.js
// Serverless function that proxies requests to the Anthropic API
// keeping the API key safe on the server side.

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'API key não configurada. Configure ANTHROPIC_API_KEY no painel do Netlify.' }),
    }
  }

  let body
  try {
    body = JSON.parse(event.body)
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'JSON inválido.' }) }
  }

  const { address, area, type, bedrooms, bathrooms, parking, floor, value, amenities } = body

  if (!address || !area || !value) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Dados incompletos.' }) }
  }

  const amenityList = amenities?.length > 0
    ? amenities.join(', ')
    : 'nenhuma comodidade especial'

  const floorInfo = floor ? `, andar ${floor}` : ''

  const prompt = `Você é um especialista no mercado imobiliário brasileiro, com profundo conhecimento de preços de aluguel em todas as regiões do país.

Analise o imóvel abaixo e retorne uma estimativa de faixa de preços de aluguel para a região:

IMÓVEL:
- Tipo: ${type}
- Endereço: ${address.logradouro || ''}, ${address.bairro}, ${address.localidade}/${address.uf} (CEP: ${address.cep})
- Área: ${area}m²
- Quartos: ${bedrooms}
- Banheiros: ${bathrooms}
- Vagas de garagem: ${parking}${floorInfo}
- Comodidades: ${amenityList}
- Valor pedido: R$ ${Number(value).toLocaleString('pt-BR')}

Considere o perfil socioeconômico do bairro e da cidade, a infraestrutura local, a proximidade com centros comerciais e transporte, e os padrões atuais do mercado imobiliário brasileiro em 2024/2025.

Responda APENAS com um JSON válido, sem markdown ou texto adicional, exatamente neste formato:
{
  "verdict": "justo",
  "min": 2000,
  "max": 3500,
  "median": 2700,
  "pricePerM2": 36,
  "analysis": "Texto de 2-3 frases contextualizando o preço na região, mencionando o bairro e características locais.",
  "tips": [
    "Dica prática 1 para o inquilino ou interessado",
    "Dica prática 2 sobre negociação ou comparação",
    "Dica prática 3 sobre o mercado local"
  ]
}

Valores para "verdict": "abaixo" (>15% abaixo da mediana), "justo" (dentro de ±15% da mediana), "acima" (15-40% acima da mediana), "muito_acima" (>40% acima da mediana).

Todos os valores monetários devem ser números inteiros em reais, sem formatação.`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 800,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}))
      console.error('Anthropic API error:', errData)
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'Erro ao consultar a IA. Tente novamente.' }),
      }
    }

    const aiData = await response.json()
    const rawText = aiData.content?.[0]?.text || ''

    // Strip any accidental markdown fences
    const clean = rawText.replace(/```json|```/g, '').trim()

    let parsed
    try {
      parsed = JSON.parse(clean)
    } catch {
      console.error('Failed to parse AI response:', rawText)
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'Resposta da IA em formato inesperado. Tente novamente.' }),
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed),
    }
  } catch (err) {
    console.error('Function error:', err)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Erro interno do servidor.' }),
    }
  }
}
