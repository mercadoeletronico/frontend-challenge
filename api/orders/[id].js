export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  const { id } = req.query
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const response = await fetch(`https://api.mercadoe.space/orders/${id}`)
    
    if (!response.ok) {
      return res.status(response.status).json({ 
        error: `API returned ${response.status}: ${response.statusText}` 
      })
    }

    const data = await response.json()
    return res.status(200).json(data)
    
  } catch (error) {
    console.error('Proxy error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}