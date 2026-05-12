import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Limpiar datos existentes en orden inverso de dependencias
  await prisma.interview.deleteMany({});
  await prisma.application.deleteMany({});
  await prisma.interviewStep.deleteMany({});
  await prisma.position.deleteMany({});
  await prisma.interviewFlow.deleteMany({});
  await prisma.interviewType.deleteMany({});
  await prisma.education.deleteMany({});
  await prisma.workExperience.deleteMany({});
  await prisma.resume.deleteMany({});
  await prisma.candidate.deleteMany({});
  await prisma.employee.deleteMany({});
  await prisma.company.deleteMany({});

  // Crear empresas
  const company1 = await prisma.company.create({
    data: {
      name: 'TechCorp',
    },
  });

  const company2 = await prisma.company.create({
    data: {
      name: 'InnovateInc',
    },
  });

  // Crear empleados
  const employee1 = await prisma.employee.create({
    data: {
      companyId: company1.id,
      name: 'Alice Johnson',
      email: 'alice@techcorp.com',
      role: 'HR Manager',
    },
  });

  const employee2 = await prisma.employee.create({
    data: {
      companyId: company1.id,
      name: 'Bob Smith',
      email: 'bob@techcorp.com',
      role: 'Tech Lead',
    },
  });

  const employee3 = await prisma.employee.create({
    data: {
      companyId: company2.id,
      name: 'Charlie Brown',
      email: 'charlie@innovateinc.com',
      role: 'Recruiter',
    },
  });

  const employee4 = await prisma.employee.create({
    data: {
      companyId: company2.id,
      name: 'Diana Prince',
      email: 'diana@innovateinc.com',
      role: 'CTO',
    },
  });

  const employee5 = await prisma.employee.create({
    data: {
      name: 'Eve Wilson',
      email: 'eve@freelance.com',
      role: 'Consultant',
      companyId: null,
    },
  });

  // Crear tipos de entrevista
  const interviewType1 = await prisma.interviewType.create({
    data: {
      name: 'Technical Interview',
      description: 'Technical skills assessment',
    },
  });

  const interviewType2 = await prisma.interviewType.create({
    data: {
      name: 'Behavioral Interview',
      description: 'Behavioral and cultural fit assessment',
    },
  });

  const interviewType3 = await prisma.interviewType.create({
    data: {
      name: 'HR Interview',
      description: 'HR and administrative interview',
    },
  });

  // Crear flujos de entrevista
  const interviewFlow1 = await prisma.interviewFlow.create({
    data: {
      description: 'Standard tech position flow',
    },
  });

  const interviewFlow2 = await prisma.interviewFlow.create({
    data: {
      description: 'Management position flow',
    },
  });

  // Crear steps para flow1
  const step1 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType1.id,
      name: 'Initial Technical Screen',
      orderIndex: 1,
    },
  });

  const step2 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType2.id,
      name: 'Behavioral Interview',
      orderIndex: 2,
    },
  });

  const step3 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow1.id,
      interviewTypeId: interviewType3.id,
      name: 'Final HR Interview',
      orderIndex: 3,
    },
  });

  // Crear steps para flow2
  const step4 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow2.id,
      interviewTypeId: interviewType2.id,
      name: 'Leadership Interview',
      orderIndex: 1,
    },
  });

  const step5 = await prisma.interviewStep.create({
    data: {
      interviewFlowId: interviewFlow2.id,
      interviewTypeId: interviewType3.id,
      name: 'Executive Interview',
      orderIndex: 2,
    },
  });

  // Crear posiciones
  const position1 = await prisma.position.create({
    data: {
      companyId: company1.id,
      interviewFlowId: interviewFlow1.id,
      title: 'Senior Software Engineer',
      description: 'Develop and maintain software applications',
      status: 'OPEN',
      location: 'Remote',
      jobDescription: 'We are looking for a senior software engineer...',
      requirements: '5+ years experience, React, Node.js',
      responsibilities: 'Code, test, deploy applications',
      salaryMin: 80000,
      salaryMax: 120000,
      employmentType: 'FULL_TIME',
      benefits: 'Health insurance, 401k',
      companyDescription: 'Leading tech company',
      applicationDeadline: new Date('2026-06-01'),
      contactInfo: 'hr@techcorp.com',
    },
  });

  const position2 = await prisma.position.create({
    data: {
      companyId: company1.id,
      interviewFlowId: interviewFlow1.id,
      title: 'Product Manager',
      description: 'Manage product development',
      status: 'CLOSED',
      location: 'New York',
      salaryMin: 90000,
      salaryMax: 130000,
      employmentType: 'FULL_TIME',
    },
  });

  const position3 = await prisma.position.create({
    data: {
      companyId: company2.id,
      interviewFlowId: interviewFlow2.id,
      title: 'CTO',
      description: 'Chief Technology Officer',
      status: 'DRAFT',
      location: 'San Francisco',
      salaryMin: 150000,
      salaryMax: 200000,
      employmentType: 'FULL_TIME',
    },
  });

  // Crear candidatos
  const candidate1 = await prisma.candidate.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@email.com',
      phone: '+1234567890',
      address: '123 Main St, Anytown, USA',
      educations: {
        create: [
          {
            institution: 'University of Tech',
            title: 'Bachelor of Computer Science',
            startDate: new Date('2015-09-01'),
            endDate: new Date('2019-05-01'),
          },
        ],
      },
      workExperiences: {
        create: [
          {
            company: 'OldTech Inc',
            position: 'Software Engineer',
            description: 'Developed web applications',
            startDate: new Date('2019-06-01'),
            endDate: new Date('2023-12-01'),
          },
        ],
      },
    },
  });

  const candidate2 = await prisma.candidate.create({
    data: {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@email.com',
      phone: '+0987654321',
      address: '456 Oak Ave, Somewhere, USA',
    },
  });

  const candidate3 = await prisma.candidate.create({
    data: {
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@email.com',
    },
  });

  const candidate4 = await prisma.candidate.create({
    data: {
      firstName: 'Sarah',
      lastName: 'Williams',
      email: 'sarah.williams@email.com',
    },
  });

  // Crear aplicaciones
  const application1 = await prisma.application.create({
    data: {
      positionId: position1.id,
      candidateId: candidate1.id,
      status: 'REVIEWING',
      notes: 'Strong candidate',
    },
  });

  const application2 = await prisma.application.create({
    data: {
      positionId: position1.id,
      candidateId: candidate2.id,
      status: 'SUBMITTED',
    },
  });

  const application3 = await prisma.application.create({
    data: {
      positionId: position2.id,
      candidateId: candidate3.id,
      status: 'ACCEPTED',
    },
  });

  // Crear entrevistas
  await prisma.interview.create({
    data: {
      applicationId: application1.id,
      interviewStepId: step1.id,
      employeeId: employee1.id,
      interviewDate: new Date('2026-05-15T10:00:00Z'),
      result: 'PASS',
      score: 85,
      notes: 'Good technical skills',
    },
  });

  await prisma.interview.create({
    data: {
      applicationId: application1.id,
      interviewStepId: step2.id,
      employeeId: employee2.id,
      interviewDate: new Date('2026-05-20T14:00:00Z'),
      result: 'PENDING',
    },
  });

  await prisma.interview.create({
    data: {
      applicationId: application3.id,
      interviewStepId: step4.id,
      employeeId: employee3.id,
      interviewDate: new Date('2026-05-10T09:00:00Z'),
      result: 'PASS',
      score: 90,
    },
  });

  await prisma.interview.create({
    data: {
      applicationId: application3.id,
      interviewStepId: step5.id,
      employeeId: employee4.id,
      interviewDate: new Date('2026-05-12T11:00:00Z'),
      result: 'PASS',
      score: 88,
    },
  });

  console.log('Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });