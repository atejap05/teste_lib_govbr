import { useState, useCallback } from "react";
import {
  Input,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  RadioItem,
  Switch,
  DateTimePicker,
  Upload,
  Button,
  Message,
  Modal,
  ModalBody,
  ModalFooter,
  Alert,
  Divider
} from "gov-br-react-ui";

const FormPage = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    telefone: "",
    cargo: "",
    descricao: "",
    categoria: "",
    termos: false,
    notificacoes: false,
    tipoConta: "",
    dataNascimento: null as Date | null,
    arquivos: null as File[] | null
  });

  const [showModal, setShowModal] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [messageStatus, setMessageStatus] = useState<"success" | "danger" | "warning" | "info">("success");
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<string[]>([]);
  const [selectedRadio, setSelectedRadio] = useState<string>("");

  // Opções para Select
  const opcoesCargo = [
    { id: "1", label: "Desenvolvedor" },
    { id: "2", label: "Analista" },
    { id: "3", label: "Gerente" },
    { id: "4", label: "Designer" },
    { id: "5", label: "Coordenador" }
  ];

  const opcoesCategoria = [
    { id: "1", label: "Tecnologia" },
    { id: "2", label: "Financeiro" },
    { id: "3", label: "RH" },
    { id: "4", label: "Marketing" },
    { id: "5", label: "Operações" }
  ];

  // Opções para CheckboxGroup
  const opcoesInteresses = [
    {
      id: "interesse1",
      name: "interesses",
      label: "Desenvolvimento Web",
      value: "web"
    },
    {
      id: "interesse2",
      name: "interesses",
      label: "Mobile",
      value: "mobile"
    },
    {
      id: "interesse3",
      name: "interesses",
      label: "Data Science",
      value: "data"
    },
    {
      id: "interesse4",
      name: "interesses",
      label: "DevOps",
      value: "devops"
    }
  ];

  // Opções para RadioGroup
  const opcoesTipoConta = [
    {
      id: "tipo1",
      name: "tipoConta",
      value: "pessoal",
      label: "Conta Pessoal"
    },
    {
      id: "tipo2",
      name: "tipoConta",
      value: "empresarial",
      label: "Conta Empresarial"
    },
    {
      id: "tipo3",
      name: "tipoConta",
      value: "governamental",
      label: "Conta Governamental"
    }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };


  const handleRadioGroupChange = (value: string) => {
    setSelectedRadio(value);
    handleInputChange("tipoConta", value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validação básica
    if (!formData.nome || !formData.email) {
      setMessageStatus("danger");
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 3000);
      return;
    }
    setShowModal(true);
  };

  const handleConfirmSubmit = () => {
    setShowModal(false);
    setMessageStatus("success");
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 5000);
    // Reset form
    setFormData({
      nome: "",
      email: "",
      senha: "",
      telefone: "",
      cargo: "",
      descricao: "",
      categoria: "",
      termos: false,
      notificacoes: false,
      tipoConta: "",
      dataNascimento: null,
      arquivos: null
    });
    setSelectedCheckboxes([]);
    setSelectedRadio("");
  };

  const handleUploadChange = useCallback((files: File[]) => {
    console.log("Upload files:", files);
    // Atualiza apenas se houver arquivos
    if (files && Array.isArray(files) && files.length > 0) {
      setFormData(prev => ({ ...prev, arquivos: files }));
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Formulário de Cadastro</h1>
        <p className="text-gray-600 mt-1">Demonstração dos componentes de formulário da biblioteca gov-br-react-ui</p>
      </div>

      {/* Alertas informativos */}
      <Alert
        text="Preencha todos os campos obrigatórios marcados com asterisco (*)"
        status="info"
      />

      {/* Mensagem de feedback */}
      {showMessage && (
        <Message
          status={messageStatus}
          title={messageStatus === "success" ? "Sucesso!" : "Erro!"}
          message={
            messageStatus === "success"
              ? "Formulário enviado com sucesso!"
              : "Por favor, preencha todos os campos obrigatórios."
          }
          duration={5000}
        />
      )}

      <Divider orientation="horizontal" size="md" />

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input Text */}
          <Input
            id="nome"
            label="Nome Completo *"
            placeholder="Digite seu nome completo"
            value={formData.nome}
            onChange={(e) => handleInputChange("nome", e.target.value)}
            status={formData.nome ? "success" : null}
            feedback={formData.nome ? "Nome válido" : undefined}
            size="md"
          />

          {/* Input Email */}
          <Input
            id="email"
            type="email"
            label="Email *"
            placeholder="seu.email@example.com"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            status={formData.email && formData.email.includes("@") ? "success" : formData.email ? "danger" : null}
            feedback={formData.email && formData.email.includes("@") ? "Email válido" : formData.email ? "Email inválido" : undefined}
            size="md"
          />

          {/* Input Password */}
          <Input
            id="senha"
            type="password"
            label="Senha *"
            placeholder="Digite sua senha"
            value={formData.senha}
            onChange={(e) => handleInputChange("senha", e.target.value)}
            size="md"
          />

          {/* Input com ícone */}
          <div className="relative">
            <Input
              id="telefone"
              label="Telefone"
              placeholder="(11) 98765-4321"
              value={formData.telefone}
              onChange={(e) => handleInputChange("telefone", e.target.value)}
              size="md"
            />
            <i className="fas fa-phone absolute right-3 top-9 text-gray-400"></i>
          </div>

          {/* Select */}
          <Select
            id="cargo"
            label="Cargo"
            placeholder="Selecione um cargo"
            options={opcoesCargo}
            onSelect={(selected) => {
              handleInputChange("cargo", selected[0]?.label || "");
            }}
          />

          {/* Select Multi */}
          <Select
            id="categoria"
            label="Categorias"
            placeholder="Selecione as categorias"
            allowMultiSelect={true}
            options={opcoesCategoria}
            onSelect={(selected) => {
              handleInputChange("categoria", selected.map((s: any) => s.label).join(", "));
            }}
          />
        </div>

        {/* Textarea */}
        <Textarea
          id="descricao"
          label="Descrição"
          placeholder="Digite uma descrição sobre você..."
          value={formData.descricao}
          onChange={(e) => handleInputChange("descricao", e.target.value)}
          size="md"
          maxLength={500}
          helperText={`${formData.descricao.length}/500 caracteres`}
        />

        <Divider orientation="horizontal" size="md" />

        {/* DateTimePicker */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DateTimePicker
            id="dataNascimento"
            label="Data de Nascimento"
            placeholder="Selecione a data"
            onChange={(date) => handleInputChange("dataNascimento", date as Date)}
            mode="single"
          />

          <DateTimePicker
            id="dataHora"
            label="Data e Hora"
            placeholder="Selecione data e hora"
            enableTime={true}
            onChange={(date) => console.log("Data/Hora selecionada:", date)}
            mode="single"
          />
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* RadioGroup */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Tipo de Conta *</h3>
          <RadioGroup
            options={opcoesTipoConta}
            onSelect={handleRadioGroupChange}
            orientation="horizontal"
            value={selectedRadio}
          />
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* CheckboxGroup - Substituído por checkboxes individuais para evitar conflito checked/defaultChecked */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Áreas de Interesse</h3>
          <p className="text-sm text-gray-600 mb-4">Selecione todas as áreas que você tem interesse</p>
          <div className="flex flex-wrap gap-4">
            {opcoesInteresses.map((opcao) => (
              <Checkbox
                key={opcao.id}
                id={opcao.id}
                name={opcao.name}
                label={opcao.label}
                value={opcao.value}
                checked={selectedCheckboxes.includes(opcao.value)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCheckboxes([...selectedCheckboxes, opcao.value]);
                  } else {
                    setSelectedCheckboxes(selectedCheckboxes.filter(v => v !== opcao.value));
                  }
                }}
              />
            ))}
          </div>
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* Checkbox individual */}
        <div className="space-y-4">
          <Checkbox
            id="termos"
            name="termos"
            label="Aceito os termos e condições *"
            checked={formData.termos}
            onChange={(e) => handleInputChange("termos", e.target.checked)}
          />

          <Checkbox
            id="notificacoes"
            name="notificacoes"
            label="Desejo receber notificações por email"
            checked={formData.notificacoes}
            onChange={(e) => handleInputChange("notificacoes", e.target.checked)}
          />
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* Switch */}
        <div className="space-y-4">
          <Switch
            id="notificacoesPush"
            label="Notificações Push"
            value={formData.notificacoes ? "on" : "off"}
            onChange={(value) => handleInputChange("notificacoes", value === "on")}
            size="md"
            align="left"
          />

          <Switch
            id="modoEscuro"
            label="Modo Escuro"
            value="off"
            onChange={(value) => console.log("Modo escuro:", value)}
            size="md"
            align="left"
          />
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* Upload - Temporariamente desabilitado devido a problema de loop infinito na biblioteca */}
        {/* <Upload
          label="Anexar Documentos"
          placeholder="Arraste arquivos aqui ou clique para selecionar"
          helperText="Formatos aceitos: PDF, DOC, DOCX (máx. 10MB)"
          multiple={true}
          onChange={handleUploadChange}
        /> */}
        
        <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-gray-600 text-sm">
            <i className="fas fa-upload mr-2"></i>
            Upload de arquivos temporariamente desabilitado
          </p>
        </div>

        <Divider orientation="horizontal" size="md" />

        {/* Botões de ação */}
        <div className="flex flex-wrap gap-4 justify-end">
          <Button
            type="reset"
            variant="secondary"
            size="md"
            onClick={() => {
              setFormData({
                nome: "",
                email: "",
                senha: "",
                telefone: "",
                cargo: "",
                descricao: "",
                categoria: "",
                termos: false,
                notificacoes: false,
                tipoConta: "",
                dataNascimento: null,
                arquivos: null
              });
              setSelectedCheckboxes([]);
              setSelectedRadio("");
            }}
          >
            Limpar Formulário
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            Enviar Formulário
          </Button>
        </div>
      </form>

      {/* Modal de Confirmação */}
      <Modal
        active={showModal}
        title="Confirmar Envio"
        subtitle="Deseja realmente enviar este formulário?"
        onClose={() => setShowModal(false)}
        compact={false}
      >
        <ModalBody>
          <p className="text-gray-700">
            Ao confirmar, os dados serão enviados para processamento. 
            Verifique se todas as informações estão corretas antes de continuar.
          </p>
          <div className="mt-4 space-y-2">
            <p><strong>Nome:</strong> {formData.nome || "Não informado"}</p>
            <p><strong>Email:</strong> {formData.email || "Não informado"}</p>
            <p><strong>Cargo:</strong> {formData.cargo || "Não informado"}</p>
            <p><strong>Tipo de Conta:</strong> {formData.tipoConta || "Não informado"}</p>
          </div>
        </ModalBody>
        <ModalFooter aling="right">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowModal(false)}
          >
            Cancelar
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleConfirmSubmit}
          >
            Confirmar Envio
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default FormPage;
