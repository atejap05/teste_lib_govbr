import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { DataTable } from "gov-br-react-ui";
import { Header } from "gov-br-react-ui";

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
  const [count, setCount] = useState(0);

  return (
    <div >
      <Header size={"sm"} sticky={true} compact={false} title="Parcelamento e Transação Tributária" subtitle="Aplicação para acompanhamento e gerenciamento do parcelamento e transação tributária" menu={{
        onClick: () => console.log("Menu Clicked")
      }} headerLogo={{
        logoSrc: "https://rfbgov.sharepoint.com/sites/Labin01/_api/siteiconmanager/getsitelogo?type=%271%27&hash=638163163922462743",
        assinatura: "Laboratório de Inovação Tributária",
        href: "https://rfbgov.sharepoint.com/sites/Labin01"
      }} headerLinks={{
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
      }} persona={{
        src: "https://randomuser.me/api/portraits/men/75.jpg",
        name: "Fulano de Tal da Silva",
        description: "Auditor-Fiscal da RFB"
      }} />
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>

      <DataTable rows={dados} columns={colunas} title="Tabela GovBr Teste" />

      <div className="card">
        <button onClick={() => setCount(count => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  );
};

export default App;
