import { useState } from "react";
import { DataTable, Tab, Button, Tag, TagStatus, TagCount } from "gov-br-react-ui";
import { usuarios, transacoes } from "../../data/mockData";

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState<string | number>(1);

  // Configuração das colunas da tabela de usuários
  const colunasUsuarios = [
    { field: "id", title: "ID" },
    { field: "nome", title: "Nome" },
    { field: "email", title: "Email" },
    { field: "cpf", title: "CPF" },
    { field: "cargo", title: "Cargo" },
    { 
      field: "status", 
      title: "Status",
      render: (row: any) => {
        const statusMap: Record<string, { label: string; status: "online" | "offline" | "away" }> = {
          'ativo': { label: 'Ativo', status: 'online' },
          'inativo': { label: 'Inativo', status: 'offline' },
          'pendente': { label: 'Pendente', status: 'away' }
        };
        const statusInfo = statusMap[row.status] || { label: row.status, status: 'offline' };
        return <TagStatus label={statusInfo.label} status={statusInfo.status} size="sm" />;
      }
    },
    { field: "dataCadastro", title: "Data de Cadastro" }
  ];

  // Configuração das colunas da tabela de transações
  const colunasTransacoes = [
    { field: "id", title: "ID" },
    { field: "descricao", title: "Descrição" },
    { 
      field: "valor", 
      title: "Valor",
      render: (row: any) => {
        const formattedValue = row.valor.toLocaleString('pt-BR', { 
          style: 'currency', 
          currency: 'BRL' 
        });
        return <span className={row.tipo === 'entrada' ? 'text-green-600' : 'text-red-600'}>
          {row.tipo === 'entrada' ? '+' : '-'} {formattedValue}
        </span>;
      }
    },
    { field: "data", title: "Data" },
    { 
      field: "tipo", 
      title: "Tipo",
      render: (row: any) => {
        return row.tipo === 'entrada' 
          ? <Tag label="Entrada" size="sm" className="bg-green-100 text-green-800" />
          : <Tag label="Saída" size="sm" className="bg-red-100 text-red-800" />;
      }
    },
    { field: "categoria", title: "Categoria" },
    { 
      field: "status", 
      title: "Status",
      render: (row: any) => {
        const statusMap: Record<string, { label: string; status: "online" | "offline" | "away" }> = {
          'aprovado': { label: 'Aprovado', status: 'online' },
          'pendente': { label: 'Pendente', status: 'away' },
          'rejeitado': { label: 'Rejeitado', status: 'offline' }
        };
        const statusInfo = statusMap[row.status] || { label: row.status, status: 'offline' };
        return <TagStatus label={statusInfo.label} status={statusInfo.status} size="sm" />;
      }
    }
  ];

  // Ações para a tabela de usuários
  const acoesUsuarios = [
    {
      key: "visualizar",
      label: "Visualizar",
      onClick: (selectedRows: any[]) => {
        console.log("Visualizar:", selectedRows);
      }
    },
    {
      key: "editar",
      label: "Editar",
      onClick: (selectedRows: any[]) => {
        console.log("Editar:", selectedRows);
      }
    },
    {
      key: "excluir",
      label: "Excluir",
      onClick: (selectedRows: any[]) => {
        console.log("Excluir:", selectedRows);
      }
    }
  ];

  // Ações para a tabela de transações
  const acoesTransacoes = [
    {
      key: "aprovar",
      label: "Aprovar",
      onClick: (selectedRows: any[]) => {
        console.log("Aprovar:", selectedRows);
      }
    },
    {
      key: "rejeitar",
      label: "Rejeitar",
      onClick: (selectedRows: any[]) => {
        console.log("Rejeitar:", selectedRows);
      }
    },
    {
      key: "exportar",
      label: "Exportar",
      onClick: (selectedRows: any[]) => {
        console.log("Exportar:", selectedRows);
      }
    }
  ];

  const tabs = [
    { id: 1, label: "Usuários", description: "Gerenciamento de usuários", counter: usuarios.length },
    { id: 2, label: "Transações", description: "Histórico de transações", counter: transacoes.length }
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho com ações */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Visualize e gerencie dados do sistema</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="md">
            <i className="fas fa-file-export mr-2"></i>
            Exportar
          </Button>
          <Button variant="primary" size="md">
            <i className="fas fa-filter mr-2"></i>
            Filtrar
          </Button>
        </div>
      </div>

      {/* Tags de resumo */}
      <div className="flex flex-wrap gap-2">
        <TagCount count={usuarios.length.toString()} title="Total de Usuários" size="md" />
        <TagCount count={transacoes.length.toString()} title="Total de Transações" size="md" />
        <TagCount 
          count={transacoes.filter(t => t.status === 'pendente').length.toString()} 
          title="Pendentes" 
          size="md" 
        />
        <Tag label="Atualizado agora" size="md" />
      </div>

      {/* Tabs para alternar entre tabelas */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <Tab
          tabs={tabs}
          onClick={(tab) => setActiveTab(tab.id)}
          size="md"
        />
      </div>

      {/* Tabela de Usuários */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Usuários Cadastrados
            </h2>
            <Button variant="primary" size="sm">
              <i className="fas fa-plus mr-2"></i>
              Novo Usuário
            </Button>
          </div>
          <DataTable
            rows={usuarios}
            columns={colunasUsuarios}
            title="Lista de Usuários"
            pageSizeOptions={[5, 10, 15]}
            actions={acoesUsuarios}
            density="medium"
          />
        </div>
      )}

      {/* Tabela de Transações */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Transações Financeiras
            </h2>
            <Button variant="primary" size="sm">
              <i className="fas fa-plus mr-2"></i>
              Nova Transação
            </Button>
          </div>
          <DataTable
            rows={transacoes}
            columns={colunasTransacoes}
            title="Histórico de Transações"
            pageSizeOptions={[5, 10, 15]}
            actions={acoesTransacoes}
            density="medium"
          />
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
