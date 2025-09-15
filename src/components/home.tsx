import React, { useState } from "react";
import SearchForm from "./SearchForm";
import BidResultsList from "./BidResultsList";

interface SearchFilters {
  industrySector: string;
  state: string;
  municipality: string;
}

interface Bid {
  id: string;
  title: string;
  industrySector: string;
  region: string;
  objective: string;
  value: string;
  deadline: string;
  sourceUrl: string;
}

const Home: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchPerformed, setSearchPerformed] = useState<boolean>(false);
  const [bids, setBids] = useState<Bid[]>([]);

  // Mock data for demonstration purposes
  const mockBids: Bid[] = [
    {
      id: "1",
      title: "Aquisição de equipamentos de informática para escolas municipais",
      industrySector: "Tecnologia",
      region: "São Paulo, SP",
      objective:
        "Fornecimento de computadores, impressoras e projetores para modernização das salas de aula em 15 escolas municipais.",
      value: "R$ 1.250.000,00",
      deadline: "15/07/2023",
      sourceUrl: "https://example.com/bid/1",
    },
    {
      id: "2",
      title: "Contratação de serviços de manutenção predial",
      industrySector: "Construção Civil",
      region: "Rio de Janeiro, RJ",
      objective:
        "Serviços de manutenção preventiva e corretiva em instalações elétricas, hidráulicas e estruturais de prédios públicos.",
      value: "R$ 780.000,00",
      deadline: "22/07/2023",
      sourceUrl: "https://example.com/bid/2",
    },
    {
      id: "3",
      title: "Fornecimento de medicamentos para rede municipal de saúde",
      industrySector: "Saúde",
      region: "Belo Horizonte, MG",
      objective:
        "Aquisição de medicamentos essenciais para abastecimento de postos de saúde e hospitais municipais pelo período de 12 meses.",
      value: "R$ 3.500.000,00",
      deadline: "30/07/2023",
      sourceUrl: "https://example.com/bid/3",
    },
    {
      id: "4",
      title: "Contratação de empresa para coleta de resíduos sólidos",
      industrySector: "Meio Ambiente",
      region: "Curitiba, PR",
      objective:
        "Serviços de coleta, transporte e destinação final de resíduos sólidos urbanos em conformidade com normas ambientais.",
      value: "R$ 5.200.000,00",
      deadline: "05/08/2023",
      sourceUrl: "https://example.com/bid/4",
    },
    {
      id: "5",
      title: "Aquisição de viaturas para guarda municipal",
      industrySector: "Segurança",
      region: "Salvador, BA",
      objective:
        "Compra de 10 veículos adaptados para patrulhamento urbano, incluindo equipamentos de comunicação e sinalização.",
      value: "R$ 1.800.000,00",
      deadline: "12/08/2023",
      sourceUrl: "https://example.com/bid/5",
    },
  ];

  const handleSearch = (filters: SearchFilters) => {
    setIsLoading(true);
    setSearchPerformed(true);

    // Simulate API call with timeout
    setTimeout(() => {
      // In a real application, this would be an API call with the filters
      // For now, we'll just use our mock data
      setBids(mockBids);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-800 text-white py-6 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Licitações Search Portal</h1>
          <p className="mt-2 text-blue-100">
            Encontre licitações públicas por setor e região
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Filtros de Busca
            </h2>
            <SearchForm onSearch={handleSearch} />
          </div>
        </section>

        <section>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Resultados
            </h2>
            {searchPerformed ? (
              <BidResultsList bids={bids} isLoading={isLoading} />
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Utilize os filtros acima para buscar licitações</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-gray-100 border-t border-gray-200 mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2023 Licitações Search Portal - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
