import { useState, ReactNode } from "react";
import { Header, Menu } from "gov-br-react-ui";

interface MainLayoutProps {
  children: ReactNode;
  currentPage: 'home' | 'dashboard' | 'forms' | 'contact';
  onNavigate: (page: 'home' | 'dashboard' | 'forms' | 'contact') => void;
}

const MainLayout = ({ children, currentPage, onNavigate }: MainLayoutProps) => {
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
      id: "forms",
      content: "Formulários",
      icon: "fa-file-alt"
    },
    {
      id: "contact",
      content: "Contato",
      icon: "fa-envelope"
    }
  ];

  const handleMenuClick = (id: string) => {
    const pageMap: Record<string, 'home' | 'dashboard' | 'forms' | 'contact'> = {
      'home': 'home',
      'dashboard': 'dashboard',
      'forms': 'forms',
      'contact': 'contact'
    };
    
    const page = pageMap[id];
    if (page) {
      onNavigate(page);
      setMenuOpen(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <Header
        size="sm"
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
            url: "#"
          }, {
            label: "Dashboard",
            url: "#"
          }, {
            label: "Formulários",
            url: "#"
          }, {
            label: "Contato",
            url: "#"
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
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
