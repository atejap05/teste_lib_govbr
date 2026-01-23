import { useState } from "react";
import { DataTable } from "gov-br-react-ui";
import { Header } from "gov-br-react-ui";
import { Menu } from "gov-br-react-ui";

const dados = [
  {
    id: 1,
    firstName: "João",
    lastName: "Pereira",
    age: 29,
    fullName: "João Pereira",
  },
  {
    id: 2,
    firstName: "Aline",
    lastName: "Silva",
    age: 25,
    fullName: "Aline Silva",
  },
  {
    id: 3,
    firstName: "Lucas",
    lastName: "Santos",
    age: 30,
    fullName: "Lucas Santos",
  },
];

const colunas = [
  { field: "id", title: "ID" },
  { field: "firstName", title: "First Name" },
  { field: "lastName", title: "Last Name" },
  { field: "age", title: "Age" },
  { field: "fullName", title: "Full Name" },
];

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    {
      id: "home",
      content: "Home",
      icon: "fa-home"
    },
    {
      id: "dashboard",
      content: "Dashboard",
      icon: "fa-chart-line"
    },
    {
      id: "sobre",
      content: "Sobre",
      icon: "fa-info-circle"
    },
    {
      id: "contato",
      content: "Contato",
      icon: "fa-envelope"
    }
  ];

  const handleMenuClick = (id: string) => {
    console.log("Menu item clicked:", id);
    // Aqui você pode adicionar navegação ou outras ações
    setMenuOpen(false);
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Header
        size={"sm"}
        sticky={true}
        compact={false}
        title="Parcelamento e Transação Tributária"
        subtitle="Aplicação para acompanhamento e gerenciamento do parcelamento e transação tributária"
        menu={{
          onClick: () => setMenuOpen(!menuOpen)
        }}
        headerLogo={{
          logoSrc: "https://rfbgov.sharepoint.com/sites/Labin01/_api/siteiconmanager/getsitelogo?type=%271%27&hash=638163163922462743",
          assinatura: "Laboratório de Inovação Tributária",
          href: "https://rfbgov.sharepoint.com/sites/Labin01"
        }}
        headerLinks={{
          title: "Acesso Rápido",
          options: [{
            label: "Home",
            url: "/"
          }, {
            label: "Sobre",
            url: "/about"
          }, {
            label: "Contato",
            url: "/contact"
          }]
        }}
        persona={{
          src: "https://randomuser.me/api/portraits/men/75.jpg",
          name: "Fulano de Tal da Silva",
          description: "Auditor-Fiscal da RFB"
        }}
      />

      <Menu
        show={menuOpen}
        mode="offcanvas"
        density="large"
        items={menuItems}
        onClick={handleMenuClick}
        header={{
          title: "Menu",

          handleClose: () => setMenuOpen(false),
          image: {
            src: "https://rfbgov.sharepoint.com/sites/Labin01/_api/siteiconmanager/getsitelogo?type=%271%27&hash=638163163922462743",
            className: "w-10 h-10"
          }
        }}
        footer={{
          info: {
            content: "Laboratório de Inovação Tributária"
          }
        }}
      />

      <main className="container mx-auto px-4 py-8">
        <DataTable rows={dados} columns={colunas} title="Tabela GovBr Teste" />
      </main>
    </div>
  );
};

export default App;
