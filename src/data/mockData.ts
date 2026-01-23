// Dados mockados para demonstração dos componentes gov-br-react-ui

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  cargo: string;
  status: 'ativo' | 'inativo' | 'pendente';
  dataCadastro: string;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  data: string;
  tipo: 'entrada' | 'saida';
  status: 'aprovado' | 'pendente' | 'rejeitado';
  categoria: string;
}

export interface Estatisticas {
  totalUsuarios: number;
  usuariosAtivos: number;
  transacoesMes: number;
  valorTotal: number;
}

// Usuários mockados
export const usuarios: Usuario[] = [
  {
    id: 1,
    nome: "João Silva Pereira",
    email: "joao.silva@example.com",
    cpf: "123.456.789-00",
    telefone: "(11) 98765-4321",
    cargo: "Desenvolvedor",
    status: "ativo",
    dataCadastro: "2024-01-15"
  },
  {
    id: 2,
    nome: "Maria Santos Oliveira",
    email: "maria.santos@example.com",
    cpf: "234.567.890-11",
    telefone: "(11) 97654-3210",
    cargo: "Analista",
    status: "ativo",
    dataCadastro: "2024-02-20"
  },
  {
    id: 3,
    nome: "Pedro Costa Lima",
    email: "pedro.costa@example.com",
    cpf: "345.678.901-22",
    telefone: "(11) 96543-2109",
    cargo: "Gerente",
    status: "ativo",
    dataCadastro: "2024-01-10"
  },
  {
    id: 4,
    nome: "Ana Paula Ferreira",
    email: "ana.ferreira@example.com",
    cpf: "456.789.012-33",
    telefone: "(11) 95432-1098",
    cargo: "Designer",
    status: "pendente",
    dataCadastro: "2024-03-05"
  },
  {
    id: 5,
    nome: "Carlos Eduardo Souza",
    email: "carlos.souza@example.com",
    cpf: "567.890.123-44",
    telefone: "(11) 94321-0987",
    cargo: "Desenvolvedor",
    status: "ativo",
    dataCadastro: "2024-02-28"
  },
  {
    id: 6,
    nome: "Juliana Almeida",
    email: "juliana.almeida@example.com",
    cpf: "678.901.234-55",
    telefone: "(11) 93210-9876",
    cargo: "Analista",
    status: "inativo",
    dataCadastro: "2023-12-15"
  },
  {
    id: 7,
    nome: "Roberto Martins",
    email: "roberto.martins@example.com",
    cpf: "789.012.345-66",
    telefone: "(11) 92109-8765",
    cargo: "Coordenador",
    status: "ativo",
    dataCadastro: "2024-01-22"
  },
  {
    id: 8,
    nome: "Fernanda Rocha",
    email: "fernanda.rocha@example.com",
    cpf: "890.123.456-77",
    telefone: "(11) 91098-7654",
    cargo: "Desenvolvedor",
    status: "ativo",
    dataCadastro: "2024-02-10"
  },
  {
    id: 9,
    nome: "Lucas Henrique",
    email: "lucas.henrique@example.com",
    cpf: "901.234.567-88",
    telefone: "(11) 90987-6543",
    cargo: "Analista",
    status: "pendente",
    dataCadastro: "2024-03-12"
  },
  {
    id: 10,
    nome: "Patricia Gomes",
    email: "patricia.gomes@example.com",
    cpf: "012.345.678-99",
    telefone: "(11) 89876-5432",
    cargo: "Gerente",
    status: "ativo",
    dataCadastro: "2024-01-05"
  },
  {
    id: 11,
    nome: "Ricardo Barbosa",
    email: "ricardo.barbosa@example.com",
    cpf: "123.456.789-10",
    telefone: "(11) 88765-4321",
    cargo: "Desenvolvedor",
    status: "ativo",
    dataCadastro: "2024-02-18"
  },
  {
    id: 12,
    nome: "Camila Rodrigues",
    email: "camila.rodrigues@example.com",
    cpf: "234.567.890-21",
    telefone: "(11) 87654-3210",
    cargo: "Designer",
    status: "ativo",
    dataCadastro: "2024-01-30"
  },
  {
    id: 13,
    nome: "Bruno Carvalho",
    email: "bruno.carvalho@example.com",
    cpf: "345.678.901-32",
    telefone: "(11) 86543-2109",
    cargo: "Analista",
    status: "inativo",
    dataCadastro: "2023-11-20"
  },
  {
    id: 14,
    nome: "Amanda Dias",
    email: "amanda.dias@example.com",
    cpf: "456.789.012-43",
    telefone: "(11) 85432-1098",
    cargo: "Coordenador",
    status: "ativo",
    dataCadastro: "2024-02-25"
  },
  {
    id: 15,
    nome: "Thiago Nunes",
    email: "thiago.nunes@example.com",
    cpf: "567.890.123-54",
    telefone: "(11) 84321-0987",
    cargo: "Desenvolvedor",
    status: "ativo",
    dataCadastro: "2024-03-01"
  }
];

// Transações mockadas
export const transacoes: Transacao[] = [
  {
    id: 1,
    descricao: "Pagamento de fornecedor",
    valor: 15000.00,
    data: "2024-03-15",
    tipo: "saida",
    status: "aprovado",
    categoria: "Fornecedores"
  },
  {
    id: 2,
    descricao: "Recebimento de cliente",
    valor: 25000.00,
    data: "2024-03-14",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Vendas"
  },
  {
    id: 3,
    descricao: "Salários",
    valor: 45000.00,
    data: "2024-03-10",
    tipo: "saida",
    status: "aprovado",
    categoria: "RH"
  },
  {
    id: 4,
    descricao: "Pagamento de impostos",
    valor: 12000.00,
    data: "2024-03-12",
    tipo: "saida",
    status: "pendente",
    categoria: "Impostos"
  },
  {
    id: 5,
    descricao: "Recebimento de serviço",
    valor: 18000.00,
    data: "2024-03-13",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Serviços"
  },
  {
    id: 6,
    descricao: "Compra de equipamentos",
    valor: 35000.00,
    data: "2024-03-11",
    tipo: "saida",
    status: "rejeitado",
    categoria: "Equipamentos"
  },
  {
    id: 7,
    descricao: "Recebimento de aluguel",
    valor: 8000.00,
    data: "2024-03-09",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Aluguel"
  },
  {
    id: 8,
    descricao: "Pagamento de energia",
    valor: 2500.00,
    data: "2024-03-08",
    tipo: "saida",
    status: "aprovado",
    categoria: "Utilidades"
  },
  {
    id: 9,
    descricao: "Recebimento de consultoria",
    valor: 12000.00,
    data: "2024-03-07",
    tipo: "entrada",
    status: "pendente",
    categoria: "Serviços"
  },
  {
    id: 10,
    descricao: "Pagamento de internet",
    valor: 500.00,
    data: "2024-03-06",
    tipo: "saida",
    status: "aprovado",
    categoria: "Utilidades"
  },
  {
    id: 11,
    descricao: "Recebimento de produto",
    valor: 30000.00,
    data: "2024-03-05",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Vendas"
  },
  {
    id: 12,
    descricao: "Pagamento de seguro",
    valor: 3500.00,
    data: "2024-03-04",
    tipo: "saida",
    status: "aprovado",
    categoria: "Seguros"
  },
  {
    id: 13,
    descricao: "Recebimento de licença",
    valor: 15000.00,
    data: "2024-03-03",
    tipo: "entrada",
    status: "pendente",
    categoria: "Licenças"
  },
  {
    id: 14,
    descricao: "Pagamento de marketing",
    valor: 8000.00,
    data: "2024-03-02",
    tipo: "saida",
    status: "aprovado",
    categoria: "Marketing"
  },
  {
    id: 15,
    descricao: "Recebimento de royalties",
    valor: 22000.00,
    data: "2024-03-01",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Royalties"
  },
  {
    id: 16,
    descricao: "Pagamento de manutenção",
    valor: 4500.00,
    data: "2024-02-28",
    tipo: "saida",
    status: "aprovado",
    categoria: "Manutenção"
  },
  {
    id: 17,
    descricao: "Recebimento de investimento",
    valor: 100000.00,
    data: "2024-02-27",
    tipo: "entrada",
    status: "aprovado",
    categoria: "Investimentos"
  },
  {
    id: 18,
    descricao: "Pagamento de empréstimo",
    valor: 15000.00,
    data: "2024-02-26",
    tipo: "saida",
    status: "aprovado",
    categoria: "Financiamentos"
  }
];

// Estatísticas para cards
export const estatisticas: Estatisticas = {
  totalUsuarios: usuarios.length,
  usuariosAtivos: usuarios.filter(u => u.status === 'ativo').length,
  transacoesMes: transacoes.filter(t => {
    const data = new Date(t.data);
    const hoje = new Date();
    return data.getMonth() === hoje.getMonth() && data.getFullYear() === hoje.getFullYear();
  }).length,
  valorTotal: transacoes.reduce((acc, t) => {
    return t.tipo === 'entrada' ? acc + t.valor : acc - t.valor;
  }, 0)
};
