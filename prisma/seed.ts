import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set')
}

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function main() {
  const users = [
    {
      firstName: 'Joao',
      lastName: 'Silva',
      email: 'joao.silva@example.com',
      password: 'senha-temporaria',
      cpf: '00000000000',
      phone: '(11) 99999-9999',
      birthDate: new Date('1995-05-20'),
    },
  ]

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        firstName: user.firstName,
        lastName: user.lastName,
        password: user.password,
        cpf: user.cpf,
        phone: user.phone,
        birthDate: user.birthDate,
      },
      create: user,
    })
  }

  const products = [
    {
      name: 'Air Max 270',
      description: 'Tenis casual com excelente amortecimento.',
      price: '799.90',
      colors: ['Preto', 'Branco'],
      image: {
        src: '/images/products/air-max-270.png',
        alt: 'Air Max 270',
      },
      sizes: ['38', '39', '40', '41', '42'],
      stock: 25,
      active: true,
    },
    {
      name: 'Ultraboost Light',
      description: 'Tenis leve para corrida e uso diario.',
      price: '649.90',
      colors: ['Azul', 'Cinza'],
      image: {
        src: '/images/products/ultraboost-light.png',
        alt: 'Ultraboost Light',
      },
      sizes: ['37', '38', '39', '40', '41', '42'],
      stock: 18,
      active: true,
    },
    {
      name: 'Nike Revolution 7',
      description: 'Tenis leve e confortavel para corridas curtas.',
      price: '449.90',
      colors: ['Preto', 'Branco'],
      image: {
        src: '/images/products/nike-revolution-7.png',
        alt: 'Nike Revolution 7',
      },
      sizes: ['37', '38', '39', '40', '41', '42', '43'],
      stock: 30,
      active: true,
    },
    {
      name: 'Adidas Stan Smith',
      description: 'Classico minimalista para uso diario.',
      price: '599.90',
      colors: ['Branco', 'Verde'],
      image: {
        src: '/images/products/adidas-stan-smith.png',
        alt: 'Adidas Stan Smith',
      },
      sizes: ['38', '39', '40', '41', '42'],
      stock: 22,
      active: true,
    },
    {
      name: 'New Balance 574',
      description: 'Tenis versatil com visual retrô e conforto.',
      price: '699.90',
      colors: ['Cinza', 'Azul'],
      image: {
        src: '/images/products/new-balance-574.png',
        alt: 'New Balance 574',
      },
      sizes: ['38', '39', '40', '41', '42', '43'],
      stock: 20,
      active: true,
    },
    {
      name: 'Puma RS-X',
      description: 'Tenis urbano com design chunky e amortecimento.',
      price: '749.90',
      colors: ['Preto', 'Laranja'],
      image: {
        src: '/images/products/puma-rsx.png',
        alt: 'Puma RS-X',
      },
      sizes: ['39', '40', '41', '42', '43'],
      stock: 15,
      active: true,
    },
    {
      name: 'Converse Chuck Taylor',
      description: 'Tenis casual de cano alto inspirado no basquete.',
      price: '399.90',
      colors: ['Preto', 'Branco', 'Vermelho'],
      image: {
        src: '/images/products/converse-chuck-taylor.png',
        alt: 'Converse Chuck Taylor',
      },
      sizes: ['37', '38', '39', '40', '41', '42'],
      stock: 28,
      active: true,
    },
    {
      name: 'Vans Old Skool',
      description: 'Tenis skate de lona com faixa lateral classica.',
      price: '429.90',
      colors: ['Preto', 'Preto e Branco'],
      image: {
        src: '/images/products/vans-old-skool.png',
        alt: 'Vans Old Skool',
      },
      sizes: ['38', '39', '40', '41', '42', '43'],
      stock: 24,
      active: true,
    },
    {
      name: 'Asics Gel Nimbus',
      description: 'Tenis de corrida com alto nivel de amortecimento.',
      price: '899.90',
      colors: ['Azul', 'Cinza'],
      image: {
        src: '/images/products/asics-gel-nimbus.png',
        alt: 'Asics Gel Nimbus',
      },
      sizes: ['39', '40', '41', '42', '43', '44'],
      stock: 12,
      active: true,
    },
    {
      name: 'Mizuno Wave Rider',
      description: 'Tenis performance para corredores de todos os niveis.',
      price: '779.90',
      colors: ['Prata', 'Azul'],
      image: {
        src: '/images/products/mizuno-wave-rider.png',
        alt: 'Mizuno Wave Rider',
      },
      sizes: ['38', '39', '40', '41', '42', '43'],
      stock: 16,
      active: true,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: {
        description: product.description,
        price: product.price,
        colors: product.colors,
        image: product.image,
        sizes: product.sizes,
        stock: product.stock,
        active: product.active,
      },
      create: {
        ...product,
        price: product.price,
      },
    })
  }

  console.log(`Seed concluido: ${users.length} usuario(s), ${products.length} produto(s).`)
}

main()
  .catch((error) => {
    console.error('Falha ao executar o seed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
