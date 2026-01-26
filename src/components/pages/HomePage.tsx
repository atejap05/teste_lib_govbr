import { Card, CardHeader, CardContent, CardFooter, Button, Alert, Divider } from "gov-br-react-ui";
import { estatisticas } from "../../data/mockData";

const HomePage = () => {
  return (
    <div className="space-y-6">
      {/* Alertas de boas-vindas */}
      <div className="space-y-4 space-x-1">
        <Alert
          text="Bem-vindo ao sistema de Parcelamento e Transação Tributária!"
          status="info"
        />
        <Alert
          text="Sistema atualizado com sucesso. Novas funcionalidades disponíveis."
          status="success"
        />
      </div>

      <Divider orientation="horizontal" size="md" />

      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover={true}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Total de Usuários</h3>
              <i className="fas fa-users text-2xl text-blue-500"></i>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-800">{estatisticas.totalUsuarios}</p>
            <p className="text-sm text-gray-600 mt-2">Usuários cadastrados no sistema</p>
          </CardContent>
          <CardFooter>
            <Button variant="primary" size="sm" block>
              Ver Detalhes
            </Button>
          </CardFooter>
        </Card>

        <Card hover={true}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Usuários Ativos</h3>
              <i className="fas fa-user-check text-2xl text-green-500"></i>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-800">{estatisticas.usuariosAtivos}</p>
            <p className="text-sm text-gray-600 mt-2">Usuários ativos no momento</p>
          </CardContent>
          <CardFooter>
            <Button variant="success" size="sm" block>
              Gerenciar
            </Button>
          </CardFooter>
        </Card>

        <Card hover={true}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Transações do Mês</h3>
              <i className="fas fa-exchange-alt text-2xl text-purple-500"></i>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-800">{estatisticas.transacoesMes}</p>
            <p className="text-sm text-gray-600 mt-2">Transações realizadas este mês</p>
          </CardContent>
          <CardFooter>
            <Button variant="info" size="sm" block>
              Visualizar
            </Button>
          </CardFooter>
        </Card>

        <Card hover={true}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Saldo Total</h3>
              <i className="fas fa-dollar-sign text-2xl text-yellow-500"></i>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-800">
              R$ {estatisticas.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-gray-600 mt-2">Saldo atual do sistema</p>
          </CardContent>
          <CardFooter>
            <Button variant="warning" size="sm" block>
              Relatório
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Divider orientation="horizontal" size="md" />

      {/* Ações rápidas */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Ações Rápidas</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" size="md">
            <i className="fas fa-plus mr-2"></i>
            Novo Cadastro
          </Button>
          <Button variant="secondary" size="md">
            <i className="fas fa-file-export mr-2"></i>
            Exportar Dados
          </Button>
          <Button variant="tertiary" size="md">
            <i className="fas fa-cog mr-2"></i>
            Configurações
          </Button>
          <Button variant="info" size="md">
            <i className="fas fa-chart-bar mr-2"></i>
            Relatórios
          </Button>
          <Button variant="success" size="md">
            <i className="fas fa-check-circle mr-2"></i>
            Aprovar Pendências
          </Button>
          <Button variant="warning" size="md">
            <i className="fas fa-exclamation-triangle mr-2"></i>
            Alertas
          </Button>
        </div>
      </div>

      {/* Cards informativos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Sistema de Gestão</h3>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Sistema completo para gerenciamento de parcelamento e transações tributárias.
              Acompanhe usuários, transações e gere relatórios detalhados.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i>
                Gestão completa de usuários
              </li>
              <li className="flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i>
                Controle de transações
              </li>
              <li className="flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i>
                Relatórios em tempo real
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="primary" size="sm">
              Saiba Mais
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold">Suporte e Documentação</h3>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Acesse a documentação completa do sistema, tutoriais e entre em contato
              com nossa equipe de suporte para dúvidas e assistência técnica.
            </p>
            <div className="mt-4 space-y-2">
              <Alert text="Documentação atualizada disponível" status="info" />
            </div>
          </CardContent>
          <CardFooter>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                Documentação
              </Button>
              <Button variant="tertiary" size="sm">
                Suporte
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default HomePage;
