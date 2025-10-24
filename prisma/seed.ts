import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes
  await prisma.ticket.deleteMany();
  await prisma.flight.deleteMany();
  await prisma.airline.deleteMany();
  await prisma.user.deleteMany();

  console.log('🗑️  Dados anteriores removidos');

  // Criar usuários de teste
  const hashedPassword = await bcrypt.hash('senha123', 10);

  const user1 = await prisma.user.create({
    data: {
      email: 'joao@exemplo.com',
      password: hashedPassword,
      name: 'João Silva',
      cpf: '12345678900',
      phone: '11999999999',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'maria@exemplo.com',
      password: hashedPassword,
      name: 'Maria Santos',
      cpf: '98765432100',
      phone: '11988888888',
    },
  });

  console.log('✅ Usuários criados:', user1.name, user2.name);

  // Criar companhias aéreas
  const latam = await prisma.airline.create({
    data: {
      name: 'LATAM Airlines',
      code: 'LATAM',
    },
  });

  const gol = await prisma.airline.create({
    data: {
      name: 'GOL Linhas Aéreas',
      code: 'GOL',
    },
  });

  const azul = await prisma.airline.create({
    data: {
      name: 'Azul Linhas Aéreas',
      code: 'AZUL',
    },
  });

  console.log('✅ Companhias aéreas criadas:', latam.code, gol.code, azul.code);

  // Criar voos de exemplo
  const hoje = new Date();
  const amanha = new Date(hoje);
  amanha.setDate(amanha.getDate() + 1);

  const depoisAmanha = new Date(hoje);
  depoisAmanha.setDate(depoisAmanha.getDate() + 2);

  const proximaSemana = new Date(hoje);
  proximaSemana.setDate(proximaSemana.getDate() + 7);

  const flight1 = await prisma.flight.create({
    data: {
      flightNumber: 'LA3090',
      airlineId: latam.id,
      origin: 'São Paulo (GRU)',
      destination: 'Rio de Janeiro (GIG)',
      departureTime: new Date(amanha.setHours(8, 0, 0, 0)),
      arrivalTime: new Date(amanha.setHours(9, 15, 0, 0)),
      availableSeats: 180,
      priceEconomic: 350.00,
      priceExecutive: 850.00,
      status: 'SCHEDULED',
    },
  });

  const flight2 = await prisma.flight.create({
    data: {
      flightNumber: 'G31050',
      airlineId: gol.id,
      origin: 'São Paulo (GRU)',
      destination: 'Brasília (BSB)',
      departureTime: new Date(amanha.setHours(14, 30, 0, 0)),
      arrivalTime: new Date(amanha.setHours(16, 0, 0, 0)),
      availableSeats: 150,
      priceEconomic: 420.00,
      priceExecutive: 920.00,
      status: 'SCHEDULED',
    },
  });

  const flight3 = await prisma.flight.create({
    data: {
      flightNumber: 'AD4521',
      airlineId: azul.id,
      origin: 'Rio de Janeiro (GIG)',
      destination: 'Salvador (SSA)',
      departureTime: new Date(depoisAmanha.setHours(10, 0, 0, 0)),
      arrivalTime: new Date(depoisAmanha.setHours(12, 30, 0, 0)),
      availableSeats: 120,
      priceEconomic: 480.00,
      priceExecutive: 1050.00,
      status: 'SCHEDULED',
    },
  });

  const flight4 = await prisma.flight.create({
    data: {
      flightNumber: 'LA8012',
      airlineId: latam.id,
      origin: 'São Paulo (GRU)',
      destination: 'Fortaleza (FOR)',
      departureTime: new Date(proximaSemana.setHours(7, 30, 0, 0)),
      arrivalTime: new Date(proximaSemana.setHours(11, 0, 0, 0)),
      availableSeats: 200,
      priceEconomic: 550.00,
      priceExecutive: 1200.00,
      status: 'SCHEDULED',
    },
  });

  const flight5 = await prisma.flight.create({
    data: {
      flightNumber: 'G32180',
      airlineId: gol.id,
      origin: 'Brasília (BSB)',
      destination: 'Manaus (MAO)',
      departureTime: new Date(proximaSemana.setHours(16, 0, 0, 0)),
      arrivalTime: new Date(proximaSemana.setHours(19, 30, 0, 0)),
      availableSeats: 130,
      priceEconomic: 680.00,
      priceExecutive: 1380.00,
      status: 'SCHEDULED',
    },
  });

  console.log('✅ Voos criados:', flight1.flightNumber, flight2.flightNumber, flight3.flightNumber);

  // Criar algumas passagens de exemplo
  const ticket1 = await prisma.ticket.create({
    data: {
      flightId: flight1.id,
      userId: user1.id,
      passengerName: 'João Silva',
      passengerCpf: '12345678900',
      seatNumber: '12A',
      class: 'ECONOMIC',
      price: 350.00,
      status: 'CONFIRMED',
    },
  });

  const ticket2 = await prisma.ticket.create({
    data: {
      flightId: flight2.id,
      userId: user2.id,
      passengerName: 'Maria Santos',
      passengerCpf: '98765432100',
      seatNumber: '8B',
      class: 'EXECUTIVE',
      price: 920.00,
      status: 'CONFIRMED',
    },
  });

  // Atualizar assentos disponíveis nos voos
  await prisma.flight.update({
    where: { id: flight1.id },
    data: { availableSeats: 179 },
  });

  await prisma.flight.update({
    where: { id: flight2.id },
    data: { availableSeats: 149 },
  });

  console.log('✅ Passagens criadas:', ticket1.seatNumber, ticket2.seatNumber);

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log('\n📊 Resumo:');
  console.log(`   - ${await prisma.user.count()} usuários`);
  console.log(`   - ${await prisma.airline.count()} companhias aéreas`);
  console.log(`   - ${await prisma.flight.count()} voos`);
  console.log(`   - ${await prisma.ticket.count()} passagens`);
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

