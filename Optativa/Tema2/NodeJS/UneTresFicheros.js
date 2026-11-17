const fs = require('fs/promises')

async function unir () {
  try {
    const [a, b, c] = await Promise.all([
      fs.readFile('a.txt', 'utf8'),
      fs.readFile('b.txt', 'utf8'),
      fs.readFile('c.txt', 'utf8')
    ])

    const texto = a + b + c
    await fs.writeFile('todo.txt', texto)
    console.log('todo.txt creado correctamente')
    
  } catch (err) {
    console.error('Error:', err.message)
  }
}

unir()