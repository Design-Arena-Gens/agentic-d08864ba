import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { message } = await request.json()

    // Simulation d'IA avec réponses intelligentes
    const responses = {
      'bonjour': 'Bonjour! Comment puis-je vous aider aujourd\'hui?',
      'hello': 'Hello! How can I assist you?',
      'comment ça va': 'Je vais très bien, merci! Et vous?',
      'qui es-tu': 'Je suis un assistant IA conçu pour vous aider avec vos questions.',
      'quel temps fait-il': 'Je ne peux pas accéder aux données météo en temps réel, mais je peux vous aider avec d\'autres questions!',
      'merci': 'De rien! N\'hésitez pas si vous avez d\'autres questions.',
    }

    const lowerMessage = message.toLowerCase()
    let response = ''

    // Recherche de correspondance de mots-clés
    for (const [key, value] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        response = value
        break
      }
    }

    // Réponses basées sur des questions
    if (!response) {
      if (lowerMessage.includes('?')) {
        if (lowerMessage.includes('comment') || lowerMessage.includes('pourquoi') || lowerMessage.includes('quand')) {
          response = `Excellente question! Concernant "${message}", je dirais que cela dépend du contexte. Pouvez-vous préciser votre demande?`
        } else if (lowerMessage.includes('quel') || lowerMessage.includes('quelle')) {
          response = `Pour répondre à votre question sur "${message}", il faudrait plus de détails. Que souhaitez-vous savoir exactement?`
        } else {
          response = 'C\'est une question intéressante! Je vais faire de mon mieux pour vous aider.'
        }
      } else if (lowerMessage.includes('aide') || lowerMessage.includes('help')) {
        response = 'Je suis là pour vous aider! Posez-moi vos questions sur différents sujets : technologie, culture générale, conseils pratiques, etc.'
      } else if (lowerMessage.includes('ia') || lowerMessage.includes('intelligence artificielle')) {
        response = 'L\'intelligence artificielle est un domaine fascinant qui permet aux machines d\'apprendre et de raisonner. Cette application en est un exemple!'
      } else if (lowerMessage.includes('créer') || lowerMessage.includes('développer')) {
        response = 'Pour créer des applications, vous pouvez utiliser des frameworks comme Next.js, React, ou Vue.js. C\'est ce qui fait fonctionner cette application!'
      } else {
        response = `J'ai bien reçu votre message : "${message}". Je suis un assistant IA et je peux vous aider avec des questions générales, des explications techniques, ou simplement discuter!`
      }
    }

    // Simulation d'un délai de traitement
    await new Promise(resolve => setTimeout(resolve, 500))

    return NextResponse.json({ response })
  } catch (error) {
    return NextResponse.json(
      { response: 'Erreur lors du traitement de votre demande.' },
      { status: 500 }
    )
  }
}
