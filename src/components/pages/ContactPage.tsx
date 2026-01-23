import { useState } from "react";
import {
  Input,
  Textarea,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Card,
  CardHeader,
  CardContent,
  Divider
} from "gov-br-react-ui";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: ""
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.nome && formData.email && formData.mensagem) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({ nome: "", email: "", assunto: "", mensagem: "" });
      }, 5000);
    }
  };

  const canaisAtendimento = [
    {
      id: "email",
      icon: "fa-envelope",
      primary: "Email",
      secondary: "contato@example.gov.br"
    },
    {
      id: "telefone",
      icon: "fa-phone",
      primary: "Telefone",
      secondary: "(11) 3456-7890"
    },
    {
      id: "whatsapp",
      icon: "fa-whatsapp",
      primary: "WhatsApp",
      secondary: "(11) 98765-4321"
    },
    {
      id: "horario",
      icon: "fa-clock",
      primary: "Horário de Atendimento",
      secondary: "Segunda a Sexta, 8h às 18h"
    }
  ];

  const equipeSuporte = [
    {
      id: "1",
      nome: "Maria Silva",
      cargo: "Suporte Técnico",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      email: "maria.silva@example.gov.br"
    },
    {
      id: "2",
      nome: "João Santos",
      cargo: "Gerente de Suporte",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      email: "joao.santos@example.gov.br"
    },
    {
      id: "3",
      nome: "Ana Costa",
      cargo: "Analista de Suporte",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      email: "ana.costa@example.gov.br"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Entre em Contato</h1>
        <p className="text-gray-600 mt-1">Estamos aqui para ajudar. Envie sua mensagem ou entre em contato pelos nossos canais.</p>
      </div>

      {/* Alert de sucesso */}
      {showSuccess && (
        <Alert
          text="Mensagem enviada com sucesso! Entraremos em contato em breve."
          status="success"
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulário de Contato */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Envie sua Mensagem</h2>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="nomeContato"
                label="Nome *"
                placeholder="Digite seu nome"
                value={formData.nome}
                onChange={(e) => handleInputChange("nome", e.target.value)}
                size="md"
                status={formData.nome ? "success" : null}
              />

              <Input
                id="emailContato"
                type="email"
                label="Email *"
                placeholder="seu.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                size="md"
                status={formData.email && formData.email.includes("@") ? "success" : formData.email ? "danger" : null}
                feedback={formData.email && formData.email.includes("@") ? "Email válido" : formData.email ? "Email inválido" : undefined}
              />

              <Input
                id="assuntoContato"
                label="Assunto"
                placeholder="Qual o assunto da sua mensagem?"
                value={formData.assunto}
                onChange={(e) => handleInputChange("assunto", e.target.value)}
                size="md"
              />

              <Textarea
                id="mensagemContato"
                label="Mensagem *"
                placeholder="Digite sua mensagem aqui..."
                value={formData.mensagem}
                onChange={(e) => handleInputChange("mensagem", e.target.value)}
                size="md"
                maxLength={1000}
                helperText={`${formData.mensagem.length}/1000 caracteres`}
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                block
              >
                <i className="fas fa-paper-plane mr-2"></i>
                Enviar Mensagem
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Informações de Contato */}
        <div className="space-y-6">
          {/* Canais de Atendimento */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Canais de Atendimento</h2>
            </CardHeader>
            <CardContent>
              <List orientation="vertical" density="medium">
                {canaisAtendimento.map((canal) => (
                  <ListItem key={canal.id} onClick={() => console.log(`Canal: ${canal.primary}`)}>
                    <i className={`fas ${canal.icon} mr-3 text-blue-500`}></i>
                    <ListItemText primary={canal.primary} secondary={canal.secondary} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Equipe de Suporte */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Nossa Equipe</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {equipeSuporte.map((pessoa) => (
                  <div key={pessoa.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <Avatar
                      src={pessoa.avatar}
                      alt={pessoa.nome}
                      size="md"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{pessoa.nome}</p>
                      <p className="text-sm text-gray-600">{pessoa.cargo}</p>
                      <p className="text-xs text-gray-500 mt-1">{pessoa.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Informações Adicionais */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Informações</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <i className="fas fa-map-marker-alt text-blue-500 mt-1"></i>
                  <div>
                    <p className="font-semibold">Endereço</p>
                    <p>Av. Exemplo, 1234 - Brasília, DF<br />CEP: 70000-000</p>
                  </div>
                </div>
                <Divider orientation="horizontal" size="sm" />
                <div className="flex items-start gap-3">
                  <i className="fas fa-info-circle text-blue-500 mt-1"></i>
                  <div>
                    <p className="font-semibold">Tempo de Resposta</p>
                    <p>Respondemos em até 24 horas úteis</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Rápido */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">Perguntas Frequentes</h2>
        </CardHeader>
        <CardContent>
          <List orientation="vertical" density="medium">
            <ListItem>
              <ListItemText 
                primary="Como posso recuperar minha senha?" 
                secondary="Acesse a página de recuperação de senha e informe seu email cadastrado."
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="Qual o horário de atendimento?" 
                secondary="Atendimento de segunda a sexta-feira, das 8h às 18h."
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="Como faço para atualizar meus dados?" 
                secondary="Acesse a área de perfil e clique em 'Editar Informações'."
              />
            </ListItem>
            <ListItem>
              <ListItemText 
                primary="O sistema está com problemas. O que fazer?" 
                secondary="Entre em contato conosco pelo email ou telefone para suporte técnico."
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactPage;
