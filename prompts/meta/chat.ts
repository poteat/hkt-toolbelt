import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function main() {
  let input = ''
  process.stdin.setEncoding('utf8')

  process.stdin.on('readable', () => {
    const chunk = process.stdin.read()
    if (chunk) {
      input += chunk
    }
  })

  process.stdin.on('end', async () => {
    const res = await openai.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: input
        }
      ],
      model: 'gpt-4',
      temperature: 0
    })

    console.log(res.choices[0].message?.content)
    process.exit(0)
  })
}

if (!process.stdin.isTTY) main()
