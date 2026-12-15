// Páginas de aplicação (uma URL por tipo de obra), indexáveis desde 2026-11-27 (ver seo.config.mjs).
// Regra de ouro: nenhum fato inventado. Só fatos já presentes no arquivo/site: Galfort desde 1984,
// ex-Construtora SR, CREA-SP 0601723130, vãos livres de até 50 m, processo briefing → projeto →
// fabricação → montagem e atendimento pelo WhatsApp. Nada de preço, prazo ou garantia; nada de
// afirmar conformidade com norma ou ART da empresa (no máximo, orientar a perguntar quem assina o
// projeto e a responsabilidade técnica); sem clientes/obras nomeados e sem área atendida nova.
// Explicação técnica genérica e verdadeira é bem-vinda; cada aplicação tem textos e FAQs próprios.

export interface Faq { q: string; a: string }
export interface Section { h2: string; p: string[]; list?: string[] }
export interface Application {
  slug: string;
  label: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  sections: Section[];
  faq: Faq[];
  related: string[];
  anchor: string;
  ogImage: string;
  ogAlt: string;
}

export const APPLICATIONS: Application[] = [
  {
    slug: 'galpoes',
    label: 'Galpões',
    h1: 'Galpões em estrutura metálica pré-fabricada',
    metaTitle: 'Galpão Metálico com Vão Livre até 50 m | Galfort',
    metaDescription: 'Galpão em estrutura metálica pré-fabricada com vão livre de até 50 m, sem pilares no meio e montagem ágil. Peça orçamento à Galfort pelo WhatsApp.',
    lead: 'Galpão em estrutura metálica pré-fabricada cobre área ampla sem pilares no meio: componentes fabricados antes e montados no local, vão livre de até 50 metros e projeto sob medida.',
    sections: [
      {
        h2: 'Vão livre e pé-direito: o que decidem no galpão',
        p: [
          'O vão livre é a distância entre apoios sem pilar intermediário. É ele que define quanto da área interna pode ser ocupada e reorganizada sem desvio: estoque, máquinas, veículos ou área de trabalho ficam num espaço contínuo, e mudar o layout depois não exige contornar pilares.',
          'Pé-direito é a altura livre interna. Precisa acomodar o uso real — altura de armazenagem, de máquinas ou de veículos — e também a estrutura da cobertura. Definir vão e pé-direito no briefing evita pagar por altura sem uso ou descobrir tarde que falta altura.',
        ],
      },
      {
        h2: 'Cobertura e fechamento mudam o uso do galpão',
        p: [
          'A cobertura protege a área e influencia iluminação e ventilação internas conforme as soluções adotadas no projeto. O fechamento lateral define se o galpão será aberto, parcialmente fechado ou totalmente fechado, o que muda a proteção contra chuva lateral e a forma de operar portas e acessos.',
          'Por isso, dois galpões com a mesma área podem ser obras bem diferentes: um depósito aberto para veículos pede outra solução que um galpão fechado para produção ou armazenagem. Uso, cobertura e fechamento se decidem juntos, ainda na conversa inicial.',
        ],
      },
      {
        h2: 'Ampliação: prever hoje facilita crescer depois',
        p: [
          'Se a ampliação entra no projeto inicial, a estrutura já nasce preparada para receber prolongamento ou novos módulos, em vez de exigir reforços improvisados depois. Se crescer está nos planos, diga isso antes do orçamento.',
          'O mesmo vale para usos internos futuros, como área elevada ou espaço administrativo dentro do galpão: prever a possibilidade no projeto é diferente de encaixá-la numa estrutura dimensionada só para a cobertura.',
        ],
      },
      {
        h2: 'Como orçar um galpão em estrutura metálica',
        p: [
          'Você não precisa de projeto pronto para começar. O processo segue briefing, projeto, fabricação e montagem, e a primeira conversa transforma a necessidade em uso e medidas definidos. Para agilizar, envie pelo WhatsApp:',
        ],
        list: [
          'Tipo de uso: armazenagem, produção, comércio, veículos ou outro',
          'Largura, comprimento e pé-direito aproximados',
          'Cidade da obra e fotos do terreno, se tiver',
          'Se pretende fechar as laterais e se prevê ampliação futura',
        ],
      },
    ],
    faq: [
      { q: 'Qual o maior vão livre possível num galpão?', a: 'A Galfort trabalha com vãos livres de até 50 metros. O vão adequado depende da largura do terreno, do uso interno e do pé-direito pretendido — nem sempre o maior vão é o necessário.' },
      { q: 'Preciso de projeto pronto para orçar o galpão?', a: 'Não. Envie uso, medidas aproximadas e cidade pelo WhatsApp. Se já tiver projeto ou desenho, envie também: ajuda a conversa, mas não é pré-requisito para pedir o orçamento.' },
      { q: 'Quanto custa e qual o prazo de um galpão metálico?', a: 'Não há valor nem prazo únicos: variam com área, vão livre, pé-direito, tipo de cobertura, fechamento lateral e cidade da obra. Por isso o orçamento é sob medida — peça pelo WhatsApp com as medidas aproximadas para receber a estimativa do seu caso.' },
      { q: 'Dá para ter mezanino ou escritório dentro do galpão?', a: 'É uma possibilidade quando o pé-direito permite, mas precisa entrar no dimensionamento, porque a área elevada acrescenta carga à estrutura. Informe essa intenção já no briefing para o projeto considerar o uso completo.' },
    ],
    related: ['industrial', 'logistica', 'mezaninos'],
    anchor: 'galpões em estrutura metálica',
    ogImage: 'trabalhos/5.webp',
    ogAlt: 'Interior de galpão com treliças metálicas brancas no teto, luminárias e corredor entre veículos',
  },
  {
    slug: 'mezaninos',
    label: 'Mezaninos',
    h1: 'Mezaninos em estrutura metálica',
    metaTitle: 'Mezanino Metálico sob Medida | Galfort',
    metaDescription: 'Mezaninos em estrutura metálica para ampliar a área útil de galpões, lojas e indústrias. Projeto personalizado. Solicite orçamento à Galfort.',
    lead: 'O mezanino metálico cria um novo pavimento dentro do espaço existente. Você amplia a área útil sem aumentar o terreno.',
    sections: [
      {
        h2: 'Quando um mezanino faz sentido',
        p: [
          'Quando o galpão ou a loja tem pé-direito sobrando e falta área para estoque, escritório ou produção.',
          'A estrutura metálica é montada com componentes pré-fabricados. A montagem tende a ser mais limpa e organizada do que a de obras tradicionais.',
        ],
      },
      {
        h2: 'O que define o projeto',
        p: [
          'A carga prevista é o ponto central: pessoas, mercadorias, máquinas ou empilhadeiras. Cada caso exige dimensionamento próprio.',
          'Acessos, escadas e a integração com a estrutura existente também entram na conversa. A Galfort avalia o cenário e propõe a solução.',
        ],
      },
    ],
    faq: [
      { q: 'O mezanino precisa de projeto estrutural?', a: 'Sim. Toda estrutura metálica deve ser dimensionada por profissional habilitado, de acordo com a carga e o uso. Ao orçar, pergunte quem assina o projeto e a responsabilidade técnica do mezanino.' },
      { q: 'O que enviar para orçar um mezanino?', a: 'Medidas da área, pé-direito disponível, uso pretendido (estoque, escritório, produção) e fotos do espaço, pelo WhatsApp. Se já houver projeto ou desenho, envie junto; se não houver, a conversa começa por essas informações.' },
      { q: 'Quanto custa e qual o prazo de um mezanino metálico?', a: 'Valor e prazo variam com a área do mezanino, a carga que ele vai suportar, a necessidade de escadas e acessos e a integração com a estrutura existente. Peça orçamento pelo WhatsApp com medidas e uso para receber a estimativa do seu caso.' },
      { q: 'O mezanino pode receber estoque pesado?', a: 'Depende do dimensionamento: mercadoria armazenada pesa bem mais que pessoas num escritório, e isso muda a estrutura. Informe o tipo de carga e como ela será movimentada já no pedido de orçamento.' },
    ],
    related: ['galpoes', 'comercial', 'industrial'],
    anchor: 'mezaninos em estrutura metálica',
    ogImage: 'trabalhos/26.webp',
    ogAlt: 'Detalhe interno de treliça metálica branca e telhado com luminárias',
  },
  {
    slug: 'ginasios',
    label: 'Ginásios',
    h1: 'Ginásios e coberturas esportivas em estrutura metálica',
    metaTitle: 'Estrutura Metálica para Ginásios e Quadras | Galfort',
    metaDescription: 'Estruturas metálicas pré-fabricadas para ginásios e coberturas de quadras, com grandes vãos livres e projeto sob medida. Peça orçamento à Galfort.',
    lead: 'Ginásios e quadras cobertas precisam de grandes áreas livres, sem pilares no meio do jogo. A estrutura metálica resolve esse desafio.',
    sections: [
      {
        h2: 'Grandes vãos para esporte e eventos',
        p: [
          'Com vãos livres de até 50 metros, a estrutura metálica deixa a área de jogo desimpedida.',
          'A pré-fabricação reduz o tempo de montagem no local. Isso ajuda escolas, clubes e condomínios a retomarem o uso do espaço mais cedo.',
        ],
      },
      {
        h2: 'Cobertura de quadras existentes',
        p: [
          'Coberturas metálicas também atendem quadras que já existem. Veja exemplos de obras na galeria do site.',
        ],
      },
    ],
    faq: [
      { q: 'É possível cobrir uma quadra que já existe?', a: 'Depende das medidas e das condições do terreno. Envie fotos e dimensões pelo WhatsApp para uma avaliação inicial.' },
      { q: 'Preciso de projeto antes de orçar a cobertura da quadra?', a: 'Não é pré-requisito. Envie as dimensões da quadra, fotos do local e a cidade da obra pelo WhatsApp; se já tiver algum desenho ou projeto, ele pode acompanhar a solicitação.' },
      { q: 'Quanto custa e qual o prazo de um ginásio ou cobertura esportiva?', a: 'Valor e prazo variam com o vão a cobrir, a altura pretendida, o tipo de cobertura, o fechamento ou não das laterais e as condições do terreno. Peça orçamento pelo WhatsApp com medidas e fotos para receber a estimativa do seu caso.' },
      { q: 'A quadra coberta precisa de fechamento lateral?', a: 'Nem sempre: cobertura aberta protege do sol e da chuva direta, enquanto o fechamento lateral muda ventilação, iluminação e proteção contra chuva lateral. A escolha depende do uso e entra na definição do projeto.' },
    ],
    related: ['galpoes', 'comercial', 'edificios'],
    anchor: 'ginásios e coberturas esportivas em estrutura metálica',
    ogImage: 'trabalhos/46.webp',
    ogAlt: 'Cobertura de quadra esportiva com treliças metálicas em arco e telhas com faixas translúcidas',
  },
  {
    slug: 'edificios',
    label: 'Edifícios',
    h1: 'Edifícios em estrutura metálica',
    metaTitle: 'Edifícios em Estrutura Metálica | Galfort',
    metaDescription: 'Estrutura metálica para edifícios comerciais e corporativos, com precisão de fábrica e montagem ágil. Projeto sob medida. Fale com a Galfort.',
    lead: 'A estrutura metálica permite construir edifícios com precisão de fábrica e montagem ágil. O projeto é feito sob medida para cada obra.',
    sections: [
      {
        h2: 'Vantagens do aço na construção de edifícios',
        p: [
          'Os elementos chegam prontos para montar. A obra ganha organização e previsibilidade.',
          'A estrutura é leve em relação à resistência. Isso favorece projetos com áreas amplas e menos pilares.',
          'O aço é reciclável e pode reduzir desperdícios no canteiro.',
        ],
      },
      {
        h2: 'Integração com o restante da obra',
        p: [
          'A estrutura metálica convive com lajes, fechamentos e acabamentos. A compatibilização com os outros projetos é parte essencial do trabalho.',
        ],
      },
    ],
    faq: [
      { q: 'A Galfort faz o projeto arquitetônico do edifício?', a: 'O escopo de cada obra — projeto, fabricação e montagem — é definido no orçamento, conforme o tipo de edifício e os projetos que você já tem. Conte o seu caso pelo WhatsApp e a Galfort indica o caminho.' },
      { q: 'O que enviar para começar o orçamento de um edifício?', a: 'Tipo de uso, número de pavimentos pretendido, área aproximada e cidade da obra. Se já existirem projetos arquitetônico ou estrutural, envie-os pelo WhatsApp; se não existirem, a conversa começa pela descrição do empreendimento.' },
      { q: 'Quanto custa e qual o prazo da estrutura de um edifício?', a: 'Valor e prazo variam com área, número de pavimentos, vãos entre pilares, cargas previstas e integração com lajes e fechamentos. Como cada edifício é um projeto próprio, peça orçamento pelo WhatsApp para receber a estimativa do seu caso.' },
      { q: 'Quem assina o projeto estrutural do edifício?', a: 'É uma pergunta que vale fazer em qualquer orçamento de estrutura: confirme quem assina o projeto e a responsabilidade técnica, e como a estrutura metálica será compatibilizada com lajes, fechamentos e instalações.' },
    ],
    related: ['comercial', 'mezaninos', 'galpoes'],
    anchor: 'edifícios em estrutura metálica',
    ogImage: 'trabalhos/42.webp',
    ogAlt: 'Fachada de edifício com estrutura metálica vermelha aparente e painéis de vidro azul',
  },
  {
    slug: 'industrial',
    label: 'Industrial',
    h1: 'Estruturas metálicas industriais',
    metaTitle: 'Estruturas Metálicas Industriais | Galfort',
    metaDescription: 'Estruturas metálicas pré-fabricadas para indústrias: galpões, coberturas e mezaninos com vãos livres de até 50 m. Solicite orçamento à Galfort.',
    lead: 'Estrutura metálica industrial é desenhada em torno do processo produtivo: layout, cargas e altura livre vêm da operação da fábrica, e a pré-fabricação organiza fabricação e montagem em torno dessa rotina.',
    sections: [
      {
        h2: 'A estrutura nasce do processo produtivo',
        p: [
          'Numa planta industrial, a estrutura não é uma caixa genérica: ela precisa acomodar máquinas, linhas de produção, circulação de pessoas e de materiais e áreas de estoque, sem pilares onde o processo não pode parar. Por isso o projeto parte da rotina da fábrica, e não só das medidas do terreno.',
          'Vãos livres de até 50 metros ajudam a manter a área de produção contínua e reorganizar o layout quando a operação muda, em vez de adaptar a fábrica aos pilares.',
        ],
      },
      {
        h2: 'Cargas, layout e expansão definem o dimensionamento',
        p: [
          'Além do peso da própria cobertura, a estrutura industrial pode precisar considerar cargas do processo: equipamentos apoiados ou suspensos, áreas elevadas, estoques e circulação. Cada carga prevista muda o dimensionamento — e carga não informada no briefing não entra no projeto.',
        ],
        list: [
          'Layout atual e previsto da linha de produção',
          'Cargas de máquinas, equipamentos e áreas elevadas',
          'Altura livre necessária sobre máquinas e circulação',
          'Planos de expansão da planta nos próximos anos',
        ],
      },
      {
        h2: 'Industrial, galpão ou logística: qual é o seu caso?',
        p: [
          'Galpão é a forma construtiva: área ampla coberta com vão livre. Logística é o uso voltado a armazenar e movimentar mercadorias, com docas e circulação como protagonistas. Industrial é quando a estrutura serve a um processo produtivo, com cargas e layout definidos pela operação.',
          'Na prática, uma mesma planta pode combinar os três: produção num vão, estoque em outro e expedição com docas. Descrever a operação completa no briefing evita orçar só a cobertura e descobrir depois o que faltou.',
        ],
      },
      {
        h2: 'Ampliação de planta sem parar a operação',
        p: [
          'Ampliar uma indústria em funcionamento pede planejamento: a nova estrutura precisa se conectar à existente e a montagem convive com a produção. Prever a expansão já no projeto inicial — ou informar a estrutura atual ao orçar a ampliação — facilita essa integração.',
          'Se a ampliação é sobre uma construção existente, fotos, medidas e informações da estrutura atual são o ponto de partida da conversa.',
        ],
      },
    ],
    faq: [
      { q: 'A estrutura industrial pode ser ampliada depois?', a: 'Em geral sim, e é bem mais simples quando a ampliação foi prevista no projeto inicial. Informe seus planos de expansão já na solicitação do orçamento para a estrutura nascer preparada.' },
      { q: 'Preciso de projeto pronto para orçar uma estrutura industrial?', a: 'Não. Envie pelo WhatsApp o tipo de operação, medidas aproximadas, altura livre necessária e cidade da obra. Se já houver layout da planta ou projeto, envie também: ele ajuda a entender cargas e circulação.' },
      { q: 'Quanto custa e qual o prazo de uma estrutura industrial?', a: 'Valor e prazo variam com área, vão livre, altura, cargas do processo produtivo, áreas elevadas e integração com a planta existente. Por isso o orçamento é sob medida: peça pelo WhatsApp descrevendo a operação para receber a estimativa do seu caso.' },
      { q: 'Equipamentos suspensos ou apoiados entram no projeto?', a: 'Precisam entrar: qualquer carga que a estrutura vai sustentar — equipamento suspenso, área elevada, estoque — tem de ser informada no briefing para ser considerada no dimensionamento. Carga acrescentada depois pode exigir reforço.' },
    ],
    related: ['galpoes', 'logistica', 'mezaninos'],
    anchor: 'estruturas metálicas industriais sob medida',
    ogImage: 'trabalhos/13.webp',
    ogAlt: 'Galpão industrial com cobertura metálica inclinada e fachada bege',
  },
  {
    slug: 'logistica',
    label: 'Logística',
    h1: 'Estruturas metálicas para logística e armazenagem',
    metaTitle: 'Estrutura Metálica para Logística e Armazenagem | Galfort',
    metaDescription: 'Galpões e estruturas metálicas pré-fabricadas para centros logísticos e armazenagem, com grandes vãos livres. Peça orçamento à Galfort.',
    lead: 'Estrutura metálica para logística é projetada para armazenar e movimentar: área livre para circulação, altura para armazenagem vertical e docas posicionadas conforme o fluxo de recebimento e expedição.',
    sections: [
      {
        h2: 'Armazenagem vertical começa no pé-direito',
        p: [
          'Armazenar para cima aproveita o volume do galpão em vez de só a área do piso. Para isso, o pé-direito precisa acomodar a altura de armazenagem pretendida somada à estrutura da cobertura — altura livre de verdade, sem interferência onde a mercadoria e os equipamentos de movimentação vão operar.',
          'A posição dos pilares também importa: vão livre amplo permite organizar corredores e posições de armazenagem com liberdade e mudar o layout quando o tipo de mercadoria ou o volume muda.',
        ],
      },
      {
        h2: 'Docas, circulação e movimentação desenham o layout',
        p: [
          'Num centro logístico, o fluxo manda: onde os veículos encostam, onde a mercadoria é conferida, por onde circula e onde fica armazenada. Docas, portas e áreas de circulação precisam ser previstas no projeto da estrutura, porque aberturas e acessos fazem parte do fechamento e do layout interno.',
          'Sem pilares intermediários, corredores, área de expedição e estoque podem ser organizados em sequência, reduzindo cruzamentos entre quem movimenta e o que está armazenado.',
        ],
      },
      {
        h2: 'Logística, galpão ou industrial: qual é o seu caso?',
        p: [
          'Galpão é a forma construtiva: área ampla coberta com vão livre, que pode servir a muitos usos. Industrial é a estrutura desenhada em torno de um processo produtivo, com cargas de máquinas e layout de fábrica. Logística é o uso de armazenagem e movimentação, em que docas, circulação e altura de estoque definem o projeto.',
          'Se a operação mistura produção e distribuição, descreva as duas frentes no briefing: o orçamento precisa considerar o fluxo completo, não só a área coberta.',
        ],
      },
      {
        h2: 'Como orçar uma estrutura para logística',
        p: [
          'O processo segue briefing, projeto, fabricação e montagem — e você não precisa de projeto pronto para começar. Para a primeira conversa render, envie pelo WhatsApp:',
        ],
        list: [
          'Área aproximada e altura de armazenagem pretendida',
          'Tipo de mercadoria e como ela é movimentada',
          'Quantidade de docas ou portas de carga imaginada',
          'Cidade da obra e fotos do terreno, se tiver',
        ],
      },
    ],
    faq: [
      { q: 'Qual altura considerar para armazenagem vertical?', a: 'A que acomoda a altura de armazenagem pretendida mais a estrutura da cobertura, mantendo altura livre onde mercadoria e equipamentos operam. Informe como pretende armazenar e movimentar para o pé-direito ser definido no projeto.' },
      { q: 'Preciso de projeto antes de orçar um galpão logístico?', a: 'Não é pré-requisito. Envie área aproximada, altura desejada, tipo de carga e cidade da obra pelo WhatsApp. Se já tiver desenho do layout ou do terreno, envie junto para qualificar a conversa.' },
      { q: 'Quanto custa e qual o prazo de uma estrutura logística?', a: 'Valor e prazo variam com área, vão livre, pé-direito para armazenagem, número de docas e portas, fechamento e cidade da obra. Por isso o orçamento é sob medida: peça pelo WhatsApp com as informações da operação para receber a estimativa do seu caso.' },
      { q: 'As docas já entram no projeto da estrutura?', a: 'Precisam entrar desde o briefing: posição e quantidade de docas e portas afetam o fechamento, a circulação interna e o layout de armazenagem. Descreva o fluxo de recebimento e expedição ao pedir o orçamento.' },
    ],
    related: ['galpoes', 'industrial', 'mezaninos'],
    anchor: 'estruturas metálicas para logística e armazenagem',
    ogImage: 'trabalhos/9.webp',
    ogAlt: 'Galpão logístico de fachada cinza com docas de carga numeradas, visto da rua',
  },
  {
    slug: 'comercial',
    label: 'Comercial',
    h1: 'Estruturas metálicas para obras comerciais',
    metaTitle: 'Estrutura Metálica Comercial sem Pilares | Galfort',
    metaDescription: 'Salão de vendas sem pilares, layout livre e obra ágil com estrutura metálica pré-fabricada sob medida. Peça orçamento à Galfort pelo WhatsApp.',
    lead: 'Supermercados, lojas e centros comerciais precisam de áreas amplas e obras ágeis. A estrutura metálica pré-fabricada responde a essas necessidades.',
    sections: [
      {
        h2: 'Áreas amplas e livres',
        p: [
          'Os grandes vãos permitem salões de venda abertos e layouts flexíveis.',
          'A montagem de componentes pré-fabricados ajuda a organizar a obra e a planejar a abertura do espaço.',
        ],
      },
      {
        h2: 'Projeto sob medida',
        p: [
          'Cada ponto comercial tem exigências próprias de fachada, cobertura e instalações. O projeto da Galfort é personalizado para o seu caso.',
        ],
      },
      {
        h2: 'Comercial, galpão ou edifício: qual é o seu caso?',
        p: [
          'Galpão é a forma construtiva de área ampla com vão livre, pensada para uso interno livre. Edifício é a construção em pavimentos, com estrutura dimensionada para vários andares. Obra comercial é o uso voltado ao público — loja, supermercado, centro comercial — em que salão sem pilares, fachada e fluxo de clientes definem o projeto, seja num vão único ou em pavimentos.',
          'Se o ponto mistura salão de vendas, estoque e área administrativa, descreva cada parte no briefing: o orçamento considera o conjunto, não só a cobertura.',
        ],
      },
    ],
    faq: [
      { q: 'A estrutura comercial serve para reformas e ampliações?', a: 'Pode servir, conforme o caso. Envie fotos e medidas pelo WhatsApp para uma avaliação inicial.' },
      { q: 'O que enviar para orçar uma obra comercial?', a: 'Tipo de comércio, área aproximada do salão, pé-direito pretendido e cidade da obra, pelo WhatsApp. Se já houver projeto ou desenho do ponto, envie junto; se não houver, a conversa começa por essas informações.' },
      { q: 'Quanto custa e qual o prazo de uma estrutura comercial?', a: 'Valor e prazo variam com a área do salão, o vão livre sem pilares, o pé-direito, fachada e cobertura pretendidas e a cidade da obra. Por isso o orçamento é sob medida: peça pelo WhatsApp para receber a estimativa do seu caso.' },
      { q: 'Dá para ter estoque ou escritório acima do salão de vendas?', a: 'É uma possibilidade quando o pé-direito permite, com área elevada dimensionada para a carga prevista. Informe essa intenção no briefing para o projeto da estrutura comercial considerar salão e área superior juntos.' },
    ],
    related: ['edificios', 'mezaninos', 'ginasios'],
    anchor: 'estruturas metálicas para obras comerciais',
    ogImage: 'trabalhos/3.webp',
    ogAlt: 'Loja de veículos de grande porte com cobertura metálica vermelha e estacionamento amplo',
  },
];

export const bySlug = (slug: string) => APPLICATIONS.find((a) => a.slug === slug)!;
