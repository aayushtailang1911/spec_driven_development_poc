const https = require('https')
https.get('https://api.sampleapis.com/movies/action-adventure', (res) => {
  let data = ''
  res.on('data', (chunk) => data += chunk)
  res.on('end', () => {
    try {
      const json = JSON.parse(data)
      console.log('items', json.length)
      console.log(JSON.stringify(json[0], null, 2))
    } catch (err) {
      console.error('JSON error:', err)
      console.error(data.slice(0, 500))
    }
  })
}).on('error', (e) => console.error('ERR', e))
