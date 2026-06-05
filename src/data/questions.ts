/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from "../types";

export const QUESTION_BANK: Question[] = [
  // ==========================================
  // FASE 1: CONSTITUIÇÃO & CIDADANIA (Ids: 1 - 8)
  // ==========================================
  {
    id: 1,
    phaseId: 1,
    type: "multiple-choice",
    category: "Constituição",
    title: "A Constituição Federal de 1988 é conhecida como a 'Constituição Cidadã'. Mas por que ela tem esse apelido tão importante?",
    options: [
      "Porque foi escrita exclusivamente por cidadãos comuns em uma votação pela internet.",
      "Por ter reestabelecido a democracia e ampliado radicalmente os direitos civis, políticos e sociais no Brasil.",
      "Porque garante que todo cidadão receba um salário mensal fixo do governo de forma automática.",
      "Por proibir expressamente qualquer tipo de cobrança de impostos sobre os jovens trabalhadores."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A Constituição de 1988 ganhou o apelido de 'Constituição Cidadã' justamente por conta da enorme participação social em sua criação e pela histórica ampliação dos direitos humanos, civis e garantias sociais após anos de ditadura militar."
  },
  {
    id: 2,
    phaseId: 1,
    type: "true-false",
    category: "Constituição",
    title: "Segundo o Artigo 5º da nossa Constituição Federal, homens e mulheres são absolutamente iguais em direitos e obrigações.",
    correctValue: true,
    points: 100,
    explanation: "O Artigo 5º, inciso I, é muito claro: 'homens e mulheres são iguais em direitos e obrigações, nos termos desta Constituição'. É a base para lutar contra a desigualdade de gênero no trabalho e na sociedade!"
  },
  {
    id: 3,
    phaseId: 1,
    type: "sorting",
    category: "Direitos Sociais",
    title: "Classifique quais itens são Direitos Sociais garantidos pela Constituição Federal (Artigo 6º) e o que são benefícios corporativos opcionais.",
    sortingCategories: ["Direito Social Garantido", "Diferencial Opcional das Empresas"],
    sortingItems: [
      { text: "Saúde e Alimentação", category: "Direito Social Garantido" },
      { text: "Educação e Moradia", category: "Direito Social Garantido" },
      { text: "Transporte e Lazer", category: "Direito Social Garantido" },
      { text: "Vídeo game na sala de descompressão", category: "Diferencial Opcional das Empresas" },
      { text: "Viagens internacionais anuais de bônus", category: "Diferencial Opcional das Empresas" },
      { text: "Trabalho, Segurança e Previdência", category: "Direito Social Garantido" }
    ],
    points: 150,
    explanation: "O Artigo 6º da Constituição garante: a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, e a assistência aos desamparados."
  },
  {
    id: 4,
    phaseId: 1,
    type: "multiple-choice",
    category: "Direitos Sociais",
    title: "Vocês já ouviram falar de Cidadania Digital? No mundo de hoje, o acesso à internet e a proteção dos seus dados pessoais:",
    options: [
      "São apenas caprichos e não possuem nenhuma proteção legal no Brasil.",
      "Estão protegidos pela LGPD (Lei Geral de Proteção de Dados) e o acesso à internet foi incluído como direito ou garantia fundamental associado à cidadania.",
      "Pertencem apenas às grandes empresas, que podem vender seus dados para quem quiserem sem autorização.",
      "É um direito que só passa a valer para cidadãos maiores de 21 anos que comprovem residência fixa."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A proteção de dados pessoais tornou-se um direito fundamental constitucional em 2022. Além disso, leis como a LGPD e o Marco Civil da Internet asseguram que sua privacidade online seja respeitada por qualquer empresa ou aplicativo."
  },
  {
    id: 5,
    phaseId: 1,
    type: "matching",
    category: "Constituição",
    title: "Associe os Princípios Fundamentais aos seus conceitos práticos do dia a dia da cidadania:",
    matchingPairs: [
      { left: "Soberania", right: "Independência total do país para tomar suas decisões." },
      { left: "Cidadania", right: "Exercer direitos civis, políticos e sociais ativamente." },
      { left: "Dignidade Humana", right: "Garantia de sobrevivência física e mental com respeito." },
      { left: "Pluralismo Político", right: "Liberdade de convicções, ideias e opiniões diversas." }
    ],
    points: 150,
    explanation: "Os Fundamentos da República (Artigo 1º) orientam toda a sociedade brasileira rumo à dignidade, à liberdade e ao respeito mútuo, no ambiente de trabalho ou fora dele."
  },
  {
    id: 6,
    phaseId: 1,
    type: "true-false",
    category: "Constituição",
    title: "No Brasil, racismo é considerado um crime inafiançável e imprescritível pela Constituição de 1988.",
    correctValue: true,
    points: 100,
    explanation: "O racismo é uma das condutas mais repudiadas pela lei brasileira. A Constituição define claramente que a prática do racismo constitui crime inafiançável (não paga fiança) e imprescritível (pode ser julgado não importa quantos anos se passem)."
  },
  {
    id: 7,
    phaseId: 1,
    type: "problem-solving",
    category: "Direitos Sociais",
    title: "Caso Real: Júlia descobriu que um colega que faz exatamente o mesmo trabalho e tem o mesmo tempo de casa recebe 30% a mais. O que a Constituição diz sobre essa situação?",
    options: [
      "Diz que a empresa tem autonomia total para pagar salários diferentes por pura preferência pessoal.",
      "Diz que é proibida a diferença de salários, de exercício de funções e de critério de admissão por motivo de sexo, idade, cor ou estado civil.",
      "Aconselha Júlia a pedir demissão imediatamente pois ela não tem nenhuma garantia sobre igualdade salarial.",
      "Diz que salários iguais só se aplicam para quem tem cargo público."
    ],
    correctOptionIndex: 1,
    points: 120,
    explanation: "O Artigo 7º, inciso XXX da CF, proíbe explicitamente a discriminação salarial por gênero, raça, idade ou outras características quando o trabalho realizado é idêntico em produtividade e perfeição profissional."
  },
  {
    id: 8,
    phaseId: 1,
    type: "multiple-choice",
    category: "Constituição",
    title: "O voto no Brasil é um instrumento clássico de exercício de soberania popular. A partir de qual idade o voto passa a ser um DIREITO constitucional opcional (facultativo)?",
    options: [
      "Apenas ao completar 18 anos.",
      "Aos 14 anos, desde que o jovem esteja trabalhando como menor aprendiz.",
      "Aos 16 anos completos, permitindo a emissão do título de eleitor e participação ativa nas escolhas democráticas.",
      "Somente após a conclusão do Ensino Médio."
    ],
    correctOptionIndex: 2,
    points: 100,
    explanation: "No Brasil, o voto é facultativo para jovens de 16 e 17 anos (e também para maiores de 70 anos e analfabetos), tornando-se obrigatório dos 18 aos 69 anos. Um exercício direto de cidadania e posicionamento social!"
  },

  // ==========================================
  // FASE 2: LEGISLAÇÃO TRABALHISTA E CLT (Ids: 9 - 16)
  // ==========================================
  {
    id: 9,
    phaseId: 2,
    type: "multiple-choice",
    category: "Legislação Trabalhista",
    title: "A CLT (Consolidação das Leis do Trabalho) foi criada em 1943 por Getúlio Vargas. Qual é a sua principal função histórica e prática até hoje?",
    options: [
      "Controlar o horário de sono de todos os cidadãos do país.",
      "Unificar a legislação do trabalho e garantir patamares mínimos de proteção à saúde, segurança e dignidade do trabalhador.",
      "Garantir lucros fixos e intocáveis para as médias e grandes empresas.",
      "Tornar as férias opcionais, decididas apenas pelo empregador e sem direito a pagamento."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A CLT organiza em um só lugar as regras que protegem a classe trabalhadora frente ao poder econômico, garantindo salários mínimos, limites de jornada de trabalho, condições saudáveis e direitos previdenciários."
  },
  {
    id: 10,
    phaseId: 2,
    type: "true-false",
    category: "Legislação Trabalhista",
    title: "O FGTS (Fundo de Garantia do Tempo de Serviço) é descontado diretamente do salário do trabalhador, reduzindo o valor líquido que ele recebe todo mês.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! O depósito mensal do FGTS (correspondente a 8% do salário em contratos CLT e apenas 2% em contratos de Jovem Aprendiz) é uma obrigação do empregador. O valor NÃO pode ser descontado do salário do empregado."
  },
  {
    id: 11,
    phaseId: 2,
    type: "sorting",
    category: "Legislação Trabalhista",
    title: "Organize as verbas trabalhistas entre: 'Descontos Legais Permitidos' e 'Benefícios/Créditos do Trabalhador':",
    sortingCategories: ["Descontos Legais em Folha", "Benefícios e Créditos"],
    sortingItems: [
      { text: "INSS (Previdência)", category: "Descontos Legais em Folha" },
      { text: "Imposto de Renda Retido (IRRF)", category: "Descontos Legais em Folha" },
      { text: "13º Salário proporcional", category: "Benefícios e Créditos" },
      { text: "Adicional de Periculosidade", category: "Benefícios e Créditos" },
      { text: "Vale-Transporte (até limite de 6%)", category: "Descontos Legais em Folha" },
      { text: "Adicional Noturno", category: "Benefícios e Créditos" }
    ],
    points: 150,
    explanation: "Descontos legais como INSS, IRRF e a cota do vale-transporte (até 6%) são descritos no holerite para financiar direitos coletivos e individuais. Adicionais e 13º complementam a receita do trabalhador."
  },
  {
    id: 12,
    phaseId: 2,
    type: "multiple-choice",
    category: "Legislação Trabalhista",
    title: "O que diz a legislação trabalhista sobre as férias anuais remuneradas de um trabalhador em regime CLT?",
    options: [
      "O trabalhador tem direito a 30 dias de descanso remunerado após cada período de 12 meses de serviço, acrescido de 1/3 constitucional sobre o valor do salário.",
      "As férias só podem ser tiradas em parcelas únicas de 5 dias por ano sob autorização do gerente.",
      "As férias não são remuneradas, funcionando apenas como uma licença não paga para o trabalhador se ausentar.",
      "O empregador pode decidir que o funcionário nunca tire férias, pagando apenas um bônus de 50 reais como compensação."
    ],
    correctOptionIndex: 0,
    points: 100,
    explanation: "Após trabalhar 12 meses (período aquisitivo), o empregado adquire direito a 30 dias de férias (período concessivo). Além disso, ele recebe as férias antecipadamente com um acréscimo de 1/3 do seu salário atual (terço constitucional)."
  },
  {
    id: 13,
    phaseId: 2,
    type: "matching",
    category: "Legislação Trabalhista",
    title: "Faça o 'match' correto sobre as jornadas de trabalho e seus detalhes contratuais:",
    matchingPairs: [
      { left: "Jornada Padrão", right: "Máximo de 8 horas diárias e 44 semanais." },
      { left: "Hora Extra", right: "Remuneração mínima de 50% de acréscimo." },
      { left: "Intervalo Intrajornada", right: "Mínimo de 1 hora para descanso em jornadas > 6h." },
      { left: "Adicional Noturno", right: "Garantido para jornada de trabalho entre 22h e 5h." }
    ],
    points: 150,
    explanation: "A limitação do desgaste físico e mental via regulamentação de horas e descansos previne acidentes de trabalho e preserva a saúde do profissional."
  },
  {
    id: 14,
    phaseId: 2,
    type: "true-false",
    category: "Legislação Trabalhista",
    title: "O empregador pode reter a CTPS (Carteira de Trabalho e Previdência Social) por semanas para fazer anotações de cargo sem devolver ao funcionário.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! Pela lei brasileira, a Carteira de Trabalho digital ou física deve ser anotada e liberada/devolvida ao trabalhador no prazo máximo de 5 dias úteis. A retenção por prazo maior constitui infração grave."
  },
  {
    id: 15,
    phaseId: 2,
    type: "problem-solving",
    category: "Legislação Trabalhista",
    title: "Dilema Real: A empresa exige que Lucas faça mais de 4 horas extras diárias de forma contínua porque o setor está desfalcado. O que a lei estabelece sobre o limite diário de horas suplementares?",
    options: [
      "A lei permite quantas horas extras a empresa quiser, desde que pague uma pizza no final do expediente.",
      "O limite máximo legal de horas extras é de 2 (duas) horas por dia, mediante acordo individual escrito ou convenção coletiva.",
      "Horas extras são proibidas de forma absoluta, mesmo que haja emergências graves.",
      "O trabalhador deve cumprir no mínimo 6 horas extras por dia se a empresa estiver precisando bater metas de vendas."
    ],
    correctOptionIndex: 1,
    points: 120,
    explanation: "O Artigo 59 da CLT estipula que a jornada diária pode ser acrescida de horas extras, mas limitadas a no máximo duas horas por dia. O abuso constante de horas extras afeta a integridade física e psicológica do trabalhador."
  },
  {
    id: 16,
    phaseId: 2,
    type: "multiple-choice",
    category: "Legislação Trabalhista",
    title: "Qual é o prazo mínimo de antecedência exigido por lei para que o empregador notifique o empregado sobre o seu período de férias?",
    options: [
      "No final do expediente do dia anterior.",
      "Pelo menos 30 dias de antecedência, com aviso assinado por escrito ou via sistema eletrônico.",
      "Apenas 3 dias úteis antes de começar as férias.",
      "Não há prazo, o chefe pode avisar por mensagem de áudio de surpresa no domingo de manhã."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A lei exige o aviso prévio de férias de no mínimo 30 dias para que o empregado possa se planejar, marcar viagens e organizar seus compromissos com devida antecedência."
  },

  // ==========================================
  // FASE 3: DIREITOS DO JOVEM APRENDIZ (Ids: 17 - 24)
  // ==========================================
  {
    id: 17,
    phaseId: 3,
    type: "multiple-choice",
    category: "Jovem Aprendiz",
    title: "A Lei do Aprendiz (Lei nº 10.097/2000) visa à inserção de jovens no mercado através de um contrato especial. Qual é a faixa etária permitida para ser contratado como Jovem Aprendiz?",
    options: [
      "Dos 10 aos 16 anos acompanhado de tutor.",
      "Jovens entre 14 e 24 anos incompletos (com exceção de pessoas com deficiência, onde não há limite máximo de idade).",
      "Qualquer pessoa entre 18 e 65 anos de idade.",
      "Apenas adolescentes de exatamente 15 anos matriculados no primeiro ano escolar."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A contratação especial de aprendizagem é voltada para jovens dos 14 aos 24 anos incompletos. Para PCDs (Pessoas com Deficiência), o limite de 24 anos não se aplica!"
  },
  {
    id: 18,
    phaseId: 3,
    type: "true-false",
    category: "Jovem Aprendiz",
    title: "O Jovem Aprendiz que ainda não concluiu o Ensino Fundamental pode trabalhar em jornada de até 8 horas por dia sem problemas.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! A jornada do jovem aprendiz que ainda não concluiu o Ensino Fundamental é limitada a no máximo 6 horas diárias. As jornadas de 8 horas diárias são permitidas apenas para aprendizes que completaram o ensino fundamental, integrando teoria e prática."
  },
  {
    id: 19,
    phaseId: 3,
    type: "sorting",
    category: "Jovem Aprendiz",
    title: "Identifique o que são Direitos Especiais Garantidos por lei ao Jovem Aprendiz vs. Práticas Ilegais aplicadas a aprendizes:",
    sortingCategories: ["Direito Especial do Aprendiz", "Prática Ilegal ou Abusiva"],
    sortingItems: [
      { text: "Férias preferencialmente no mesmo período das férias escolares", category: "Direito Especial do Aprendiz" },
      { text: "Suporte de uma entidade formadora teórica", category: "Direito Especial do Aprendiz" },
      { text: "Realização de horas extras para bater metas atrasadas", category: "Prática Ilegal ou Abusiva" },
      { text: "Trabalho noturno entre 22h e 5h de forma regular", category: "Prática Ilegal ou Abusiva" },
      { text: "FGTS reduzido com recolhimento de apenas 2%", category: "Direito Especial do Aprendiz" },
      { text: "Obrigação de pagar pelas próprias ferramentas e fardas", category: "Prática Ilegal ou Abusiva" }
    ],
    points: 150,
    explanation: "Ao Jovem Aprendiz é estritamente proibido fazer horas extras ou realizar compensação de jornada de trabalho. Também são proibidas atividades noturnas perigosas, insalubres ou pesadas."
  },
  {
    id: 20,
    phaseId: 3,
    type: "multiple-choice",
    category: "Jovem Aprendiz",
    title: "Se um Aprendiz faltar sem justificativa médica ou legal à aula teórica da instituição capacitadora parceira da empresa, o que pode ocorrer?",
    options: [
      "Nada, as aulas teóricas são puramente virtuais e opcionais.",
      "A falta na aula prática/teórica sem justificativa médica ou no trabalho pode gerar o desconto do dia correspondente em seu salário.",
      "A empresa é multada, mas o jovem não pode sofrer nenhum desconto no bolso.",
      "O jovem ganha o bônus de folga geral automática do trabalho na semana seguinte."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "O contrato de aprendizagem possui duas frentes inseparáveis: a teórica e a prática. Faltar à capacitação teórica equivale a faltar ao trabalho comum e afeta tanto a sua nota pedagógica quanto gera descontos em folha."
  },
  {
    id: 21,
    phaseId: 3,
    type: "matching",
    category: "Jovem Aprendiz",
    title: "Complete as lacunas sobre os papéis e benefícios envolvidos no mundo da Aprendizagem:",
    matchingPairs: [
      { left: "Entidade Formadora", right: "Escolas técnicas ou ONGs que ministram o curso teórico." },
      { left: "Cota de Aprendizagem", right: "Obrigação de médias/grandes empresas em contratar de 5% a 15%." },
      { left: "Vale-Transporte", right: "Garantia de deslocamento seguro entre casa, curso e trabalho." },
      { left: "Rescisão Contratual", right: "Pode ocorrer por faltas recorrentes ou reprovação de ano." }
    ],
    points: 150,
    explanation: "A integração entre o setor produtivo, as entidades de ensino de formação profissional e o próprio jovem cria uma rampa real de inserção social qualificada."
  },
  {
    id: 22,
    phaseId: 3,
    type: "true-false",
    category: "Jovem Aprendiz",
    title: "O contrato de aprendizagem é vitalício e o jovem pode trabalhar como aprendiz na mesma área por mais de 5 anos ininterruptos.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! O contrato de aprendizagem possui vigência máxima de até 2 (dois) anos de duração (com exceção para pessoas com deficiência, cujo contrato pode ir além dependendo das características pedagógicas)."
  },
  {
    id: 23,
    phaseId: 3,
    type: "problem-solving",
    category: "Jovem Aprendiz",
    title: "Caso de Estudo: Mariana ama informática, mas seu coordenador a colocou para limpar estoques sem supervisão e carregar caixas de 30kg. Ela é menor de idade (17 anos). O que Mariana deve fazer?",
    options: [
      "Carregar o peso calada para demonstrar que é forte e aguenta pressão para ser promovida.",
      "Comunicar a situação urgente à sua instituição parceira de aprendizagem, pois o jovem aprendiz tem direito a atividades compatíveis com sua formação e menores de idade não podem fazer esforço pesado ou risco.",
      "Abandonar o trabalho sem dar explicações a ninguém e perder sua carteira assinada.",
      "Exigir um aumento de 200% para realizar a tarefa perigosa de carregar pesos."
    ],
    correctOptionIndex: 1,
    points: 120,
    explanation: "A lei proíbe expressamente o desvio de função do aprendiz ('esforço físico excessivo no trabalho pesado'), bem como escalas que firam suas aptidões de segurança de menor de idade. O suporte pedagógico pedagógico ajuda a arbitrar essas situações de desvio."
  },
  {
    id: 24,
    phaseId: 3,
    type: "multiple-choice",
    category: "Jovem Aprendiz",
    title: "E se o Jovem Aprendiz passar em um concurso público ou fechar matrícula em faculdade/universidade integral durante o contrato?",
    options: [
      "Ele deve pagar uma indenização enorme à empresa por quebra de promessa.",
      "Ele pode rescindir o contrato de aprendizagem em comum acordo por motivo de força maior, sem multas ou punições trabalhistas de sua parte.",
      "O funcionário é obrigado a continuar na empresa, abrindo mão do concurso público ou da sua faculdade.",
      "A lei determina que ele passe a trabalhar à noite em compensação imediata."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "O desenvolvimento pessoal do jovem é o maior norte do programa de aprendizagem. Se o jovem evolui para uma atividade acadêmica integral ou cargoprofissional de concurso, o desligamento é tratado com naturalidade e flexibilidade legal."
  },

  // ==========================================
  // FASE 4: ÉTICA PROFISSIONAL E POSTURA (Ids: 25 - 32)
  // ==========================================
  {
    id: 25,
    phaseId: 4,
    type: "multiple-choice",
    category: "Ética e Postura",
    title: "Sobre ética profissional no ambiente de trabalho, qual alternativa melhor define esse conceito essencial para sua carreira?",
    options: [
      "É fazer exatamente o que dá na telha para subir rápido de cargo, independente das regras internas.",
      "Conjunto de regras de conduta, empatia, compromisso, honestidade e respeito que orienta a atuação entre colegas, clientes e o ecossistema da empresa.",
      "Uma técnica secreta para conseguir mentir de forma inteligente para os supervisores.",
      "Fazer fofocas construtivas de outros setores para ajudar a empresa a descobrir fraquezas dos funcionários."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "A ética profissional vai além de obedecer normas legais: refere-se a comportamentos que cultivam confiança, transparência, igualdade e acolhimento mútuo entre as pessoas com quem você divide a jornada diária."
  },
  {
    id: 26,
    phaseId: 4,
    type: "true-false",
    category: "Ética e Postura",
    title: "Assédio moral no ambiente de trabalho caracteriza-se pela repetição sistemática de humilhações, palavras rudes ou isolamento deliberado de um funcionário.",
    correctValue: true,
    points: 100,
    explanation: "CORRETO! O assédio moral é uma violência psicológica continuada que desestabiliza a vítima e prejudica sua saúde mental. Humilhar, xingar ou excluir colegas de forma repetida viola a dignidade humana de forma inaceitável."
  },
  {
    id: 27,
    phaseId: 4,
    type: "sorting",
    category: "Ética e Postura",
    title: "Classifique as seguintes atitudes comuns no trabalho sob o prisma da atitude ética profissional:",
    sortingCategories: ["Postura Profissional Esperada", "Falta de Ética de Alto Risco"],
    sortingItems: [
      { text: "Cumprir prazos de tarefas e assumir erros cometidos", category: "Postura Profissional Esperada" },
      { text: "Vazar segredos corporativos ou códigos de clientes em redes sociais", category: "Falta de Ética de Alto Risco" },
      { text: "Usar softwares piratas no computador de trabalho para agilizar tarefas", category: "Falta de Ética de Alto Risco" },
      { text: "Debater divergências profissionais com empatia e escuta ativa", category: "Postura Profissional Esperada" },
      { text: "Criar boatos em grupos paralelos sobre a vida pessoal de colegas", category: "Falta de Ética de Alto Risco" },
      { text: "Proteger a senha dos sistemas corporativos e dados pessoais", category: "Postura Profissional Esperada" }
    ],
    points: 150,
    explanation: "Pequenas escolhas moldam sua reputação em segundos. Proteger dados corporativos, rejeitar boatos tóxicos e admitir vulnerabilidades com respeito criam ecossistemas seguros e saudáveis."
  },
  {
    id: 28,
    phaseId: 4,
    type: "multiple-choice",
    category: "Ética e Postura",
    title: "Hoje em dia, a Cidadania Digital caminha lado a lado com nossas vidas. Fazer 'prints' de conversas internas de colegas de trabalho para brincar com os amigos ou no Twitter/Instagram:",
    options: [
      "É totalmente permitido e incentivado para engajamento.",
      "Viola os deveres básicos de confidencialidade e ética corporativa, além de expor a privacidade das pessoas, podendo ocasionar advertência e até demissão por justa causa.",
      "Não há problema algum se as pessoas usarem avatares engraçados.",
      "É um direito constitucional do jovem trabalhador manifestar-se vazando os sistemas públicos."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "Segurança de dados e confidencialidade profissional são levadas muito a sério. O compartilhamento não autorizado de conteúdos internos representa falha ética gravíssima e viola as premissas da LGPD."
  },
  {
    id: 29,
    phaseId: 4,
    type: "matching",
    category: "Ética e Postura",
    title: "Associe cada valor de postura à sua aplicação real de mercado:",
    matchingPairs: [
      { left: "Compromisso", right: "Ser pontual e respeitar a entrega de metas planejadas." },
      { left: "Confidencialidade", right: "Guardar segredos operacionais, senhas e códigos." },
      { left: "Proatividade", right: "Buscar resolver pequenos gargalos sem precisar receber ordens constantes." },
      { left: "Empatia", right: "Ouvir as dificuldades de um colega sem julgar ou discriminar." }
    ],
    points: 150,
    explanation: "Atitudes colaborativas abrem canais de mentoria e aceleração de promoções espontâneas. Ética no trabalho é a fundação para o crescimento contínuo."
  },
  {
    id: 30,
    phaseId: 4,
    type: "true-false",
    category: "Ética e Postura",
    title: "Se o seu supervisor pedir de forma insistente para você falsificar ou fraudar uma nota fiscal simples para bater metas, você DEVE obedecer por respeito ao princípio de hierarquia.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! A relação de respeito hierárquico não cobre a prática de atos ilícitos ou fraudes corporativas. Se um pedido ético/legalmente duvidoso ocorrer, denuncie aos canais de compliance (ouvidoria) da empresa de forma anônima!"
  },
  {
    id: 31,
    phaseId: 4,
    type: "problem-solving",
    category: "Ética e Postura",
    title: "Caso de Estudo: No grupo do Teams, um funcionário antigo do escritório faz piadas infames e xenófobas com as sotaques de estagiários de outra região do Brasil. Qual a atitude ética ideal como colega de trabalho?",
    options: [
      "Rir junto no chat privado com figurinhas para não criar clima ruim no setor.",
      "Fazer vista grossa, pois o colega é antigo na empresa e já tem estabilidade.",
      "Posicionar-se desautorizando a piada xenófoba ou usar os canais de ética internos para reportar o preconceito de intolerância regional.",
      "Fazer piadas de volta ridicularizando o sotaque desse funcionário como vingança."
    ],
    correctOptionIndex: 2,
    points: 120,
    explanation: "A intolerância regional é crime de descriminação conforme lei ordinária civil e fere os direitos humanos básicos. Combater micro-agressões e relatar preconceitos protege o ecossistema para todos."
  },
  {
    id: 32,
    phaseId: 4,
    type: "multiple-choice",
    category: "Ética e Postura",
    title: "Em termos de postura, se o jovem aprendiz cometer um erro técnico simples em uma planilha e não souber como consertar:",
    options: [
      "Deve apagar a planilha, sumir no horário do almoço e fingir que nunca viu o documento.",
      "Deve ocultar o erro até que outra pessoa o encontre por si mesma semanas depois.",
      "Deve relatar imediatamente ao seu orientador técnico ou supervisor, assumir o equívoco com transparência e pedir orientação para corrigir juntos.",
      "Culpar o estagiário do lado mesmo sabendo que foi ele que mexeu no arquivo."
    ],
    correctOptionIndex: 2,
    points: 100,
    explanation: "Transparência é um dos principais atributos profissionais. Erros acontecem, especialmente no aprendizado. Assumir um desvio demonstra altíssima maturidade e responsabilidade profissionais."
  },

  // ==========================================
  // FASE 5: CASOS COMPLEXOS / DILEMAS TRABALHISTAS (Ids: 33 - 40)
  // ==========================================
  {
    id: 33,
    phaseId: 5,
    type: "problem-solving",
    category: "Legislação Trabalhista",
    title: "Estudo de Caso Avançado: Pedro tem 15 anos e trabalha como Jovem Aprendiz das 13h às 19h. Cerca de 3 vezes por semana, o gerente pede que ele fique até as 19h30 para acompanhar o checkout da loja, prometendo 'soltar mais cedo' na sexta-feira. Diante da CLT:",
    options: [
      "Pedro deve aceitar, pois a promessa verbal de compensação de banco de horas entre dias diferentes é totalmente válida de boca para aprendizes.",
      "A prática é estritamente ilegal. A jornada do jovem aprendiz menor de idade não pode sofrer acréscimos ou compensações (banco de horas), mesmo que a empresa prometa pagar horas extras.",
      "O gerente pode forçar Pedro de forma física se pagar as horas extras com um acréscimo de 200%.",
      "É um direito comum do gerente alterar o contrato de menores unilateralmente por necessidade urgente de estoque."
    ],
    correctOptionIndex: 1,
    points: 130,
    explanation: "O contrato do Jovem Aprendiz proíbe expressamente a prorrogação de horas e o regime de compensações independentemente de acordos verbais orais. Manter o jovem além do horário é infração contratual gravíssima pela fiscalização do trabalho."
  },
  {
    id: 34,
    phaseId: 5,
    type: "multiple-choice",
    category: "Jovem Aprendiz",
    title: "Dilema de Carreiras: Sofia está na fase final de seu contrato de 2 anos como aprendiz e recebe elogios do diretor, mas faltam poucas parcelas para ela se graduar na escola secundária. A empresa diz que quer promovê-la a Analista CLT efetiva, desde que ela troque suas aulas da noite por cursos curtos sem reconhecimento do MEC. Sofia deve priorizar:",
    options: [
      "Abandonar a escola regular imediatamente de vez por conta do primeiro salário fixo corporativo bruto.",
      "Buscar conciliação, exigindo a conclusão garantida do Ensino Médio básico, pois a educação básica é direito fundamental constitucional inalienável e a base segura para sua resiliência profissional no longo prazo.",
      "Mentir para a empresa dizendo que já terminou a escola apresentando um diploma inventado na internet.",
      "Pagar o diretor em dinheiro para que ele esqueça a exigência escolar do contrato."
    ],
    correctOptionIndex: 1,
    points: 120,
    explanation: "A educação é a infraestrutura mais vital para os adolescentes. Um salário inicial nunca deve substituir a conclusão oficial dos ensinos básicos e profissionais regulamentados, pilares do crescimento nacional de longo prazo."
  },
  {
    id: 35,
    phaseId: 5,
    type: "true-false",
    category: "Legislação Trabalhista",
    title: "No caso de demissão por 'Justa Causa' motivada por erro técnico repetido sem má-fé or roubo, o trabalhador mantém todos os direitos ao saque do FGTS, multa rescisória de 40%, seguro desemprego e aviso prévio indenizado integralmente.",
    correctValue: false,
    points: 100,
    explanation: "FALSO! A dispensa por Justa Causa (causada por faltas graves como insubordinação, indisciplina, ato de desonestidade, etc.) extingue quase todas as verbas extras. O trabalhador perde aviso prévio, seguro-desemprego, saque do FGTS e a multa rescisória de 40%. É a punição máxima trabalhista civil."
  },
  {
    id: 36,
    phaseId: 5,
    type: "sorting",
    category: "Ética e Postura",
    title: "Classifique quais ferramentas digitais corporativas e contas são propiedas exclusivas de vigilância da empresa versus contas protegidas por privacidade individual:",
    sortingCategories: ["Acesso e Monitoramento Liberado da Empresa", "Privacidade Blindada do Trabalhador"],
    sortingItems: [
      { text: "E-mail funcional corporativo (@empresa.com)", category: "Acesso e Monitoramento Liberado da Empresa" },
      { text: "Mensagens do Whatsapp pessoal rodando em aparelho privado do jovem", category: "Privacidade Blindada do Trabalhador" },
      { text: "Senhas e chaves bancárias particulares acessadas no navegador", category: "Privacidade Blindada do Trabalhador" },
      { text: "Histórico de navegação web no notebook corporativo da empresa", category: "Acesso e Monitoramento Liberado da Empresa" },
      { text: "Chats internos de ferramentas de trabalho (Sack/Teams funcional)", category: "Acesso e Monitoramento Liberado da Empresa" },
      { text: "Fotos e arquivos privados guardados no celular pessoal da pessoa", category: "Privacidade Blindada do Trabalhador" }
    ],
    points: 150,
    explanation: "As contas e redes corporativas sob domínio da empresa de ferramentas podem ser monitoradas legalmente pelos gestores. Por outro lado, seus perfis digitais de uso pessoal em celulares privados são protegidos pela intimidade e CF!"
  },
  {
    id: 37,
    phaseId: 5,
    type: "matching",
    category: "Constituição",
    title: "Associe as seguintes irregularidades no ecossistema laboral com as suas definições jurídicas e de responsabilidade civil correspondentes:",
    matchingPairs: [
      { left: "Desvio de Função", right: "Exigir tarefas totalmente alheias ao escopo pactuado no contrato." },
      { left: "Dano Moral Coletivo", right: "Ofensas repetidas à segurança mental de um grupo inteiro de operários." },
      { left: "Acidente de Trajeto", right: "Infortúnio ocorrido no deslocamento direto de ida/volta ao setor." },
      { left: "Insalubridade", right: "Trabalhar de forma exposta a agentes nocivos de saúde (ruídos, poeiras)." }
    ],
    points: 150,
    explanation: "Identificar termos e conceitos jurídicos corretos capacita o jovem a argumentar de forma madura, pacífica e bem instruída sobre melhorias ambientais e organizacionais de processos de labor."
  },
  {
    id: 38,
    phaseId: 5,
    type: "multiple-choice",
    category: "Constituição",
    title: "A CLT estipula prazos estritos para o pagamento mensal de salários. Qual é a data-limite oficial do calendário civil trabalhista para o repasse do pagamento aos funcionários de carteira assinada?",
    options: [
      "Até o dia 15 de cada mês calendário corrente.",
      "Até o 5º dia útil do mês subsequente ao trabalhado.",
      "Até a última sexta-feira útil do próprio mês trabalhado.",
      "A empresa pode atrasar até 45 dias sem nenhuma multa se justificar que foi um mês de baixas vendas corporativas."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "Conforme o Artigo 459 da CLT, o salário mensal deve estar integralmente disponível ao trabalhador até, no máximo, o quinto dia útil do mês seguinte! O atraso reiterado constitui descumprimento contratual grave e passível de punição jurídica."
  },
  {
    id: 39,
    phaseId: 5,
    type: "true-false",
    category: "Constituição",
    title: "A licença-paternidade de 5 dias corridos garantida por lei é opcional ao empregador decidir se concede ou se desconta as horas do salário do novo pai.",
    correctValue: false,
    points: 110,
    explanation: "FALSO! A licença-paternidade (de 5 dias, prorrogável por mais 15 dias em empresas cadastradas no Programa Empresa Cidadã) é um direito incondicional do trabalhador brasileiro, sem qualquer desconto de salário. Ela visa à partilha inicial de cuidados familiares."
  },
  {
    id: 40,
    phaseId: 5,
    type: "multiple-choice",
    category: "Ética e Postura",
    title: "Resolução Amigável de Conflitos: Se dois membros de sua equipe de design entrarem em discordância ríspida aberta em público sobre as cores de uma interface do cliente comercial:",
    options: [
      "Ambos devem apostar no soco físico livre no estacionamento para decidir quem ganha.",
      "O melhor caminho ético profissional é pedir calma de forma equilibrada, separar os pontos objetivos e realizar um debate sobre testes empíricos do design de forma tranquila priorizando os dados técnicos do cliente.",
      "Incentivar o conflito sutil para ver qual profissional chora ou desiste da empresa primeiro.",
      "Fazer um mutirão de votação popular ruidosa no Whatsapp humilhando o trabalho do colega perdedor."
    ],
    correctOptionIndex: 1,
    points: 100,
    explanation: "Unir conduta ética com solução orientada a fatos e empatia é a marca registrada de líderes e profissionais em ascensão. O diálogo ponderado resguarda as relações profissionais e melhora a qualidade da entrega corporativa pública."
  }
];
