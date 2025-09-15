import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import BidCard from "./BidCard";
import { Skeleton } from "@/components/ui/skeleton";

interface Bid {
  id: string;
  title: string;
  sector: string;
  region: string;
  state: string;
  municipality: string;
  objective: string;
  value: string;
  deadline: string;
  sourceUrl: string;
}

interface BidResultsListProps {
  isLoading?: boolean;
  bids?: Bid[];
  totalResults?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onSortChange?: (sortBy: string) => void;
}

const BidResultsList: React.FC<BidResultsListProps> = ({
  isLoading = false,
  bids = [
    {
      id: "1",
      title: "Aquisição de equipamentos de informática para escolas municipais",
      sector: "Tecnologia",
      region: "Sudeste",
      state: "São Paulo",
      municipality: "São Paulo",
      objective:
        "Compra de computadores, impressoras e projetores para modernização das salas de aula em 50 escolas da rede municipal de ensino.",
      value: "R$ 2.500.000,00",
      deadline: "15/12/2023",
      sourceUrl: "https://example.com/bid1",
    },
    {
      id: "2",
      title: "Contratação de serviços de manutenção predial para hospitais",
      sector: "Construção Civil",
      region: "Nordeste",
      state: "Bahia",
      municipality: "Salvador",
      objective:
        "Serviços de manutenção preventiva e corretiva em instalações elétricas, hidráulicas e estruturais de 5 hospitais públicos municipais.",
      value: "R$ 1.800.000,00",
      deadline: "20/12/2023",
      sourceUrl: "https://example.com/bid2",
    },
    {
      id: "3",
      title: "Fornecimento de merenda escolar para rede municipal",
      sector: "Alimentação",
      region: "Sul",
      state: "Rio Grande do Sul",
      municipality: "Porto Alegre",
      objective:
        "Fornecimento de alimentos para merenda escolar, incluindo produtos orgânicos e da agricultura familiar, para atender 120 escolas municipais.",
      value: "R$ 4.200.000,00",
      deadline: "10/12/2023",
      sourceUrl: "https://example.com/bid3",
    },
  ],
  totalResults = 42,
  currentPage = 1,
  onPageChange = () => {},
  onSortChange = () => {},
}) => {
  const [sortBy, setSortBy] = useState("deadline");

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onSortChange(value);
  };

  const totalPages = Math.ceil(totalResults / 10);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages are less than or equal to max visible pages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      // Calculate start and end of visible page range
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      // Adjust if we're near the beginning or end
      if (currentPage <= 2) {
        end = 4;
      } else if (currentPage >= totalPages - 1) {
        start = totalPages - 3;
      }

      // Add ellipsis if needed before middle pages
      if (start > 2) {
        pages.push("...");
      }

      // Add middle pages
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add ellipsis if needed after middle pages
      if (end < totalPages - 1) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="w-full bg-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Resultados da Busca</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Ordenar por:</span>
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deadline">Prazo (mais próximo)</SelectItem>
              <SelectItem value="value">Valor (maior)</SelectItem>
              <SelectItem value="date">Data de publicação</SelectItem>
              <SelectItem value="title">Título (A-Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        // Loading state with skeletons
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <Card key={item} className="w-full">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                  <Skeleton className="h-16 w-full" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-1/5" />
                    <Skeleton className="h-8 w-1/6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : bids.length > 0 ? (
        // Results found
        <div className="space-y-4">
          {bids.map((bid) => (
            <BidCard key={bid.id} bid={bid} />
          ))}

          <div className="mt-6">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) onPageChange(currentPage - 1);
                    }}
                    className={
                      currentPage === 1 ? "pointer-events-none opacity-50" : ""
                    }
                  />
                </PaginationItem>

                {getPageNumbers().map((page, index) => (
                  <PaginationItem key={index}>
                    {page === "..." ? (
                      <span className="px-4 py-2">...</span>
                    ) : (
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (typeof page === "number") onPageChange(page);
                        }}
                        isActive={currentPage === page}
                      >
                        {page}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages)
                        onPageChange(currentPage + 1);
                    }}
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>

          <p className="text-sm text-gray-500 text-center mt-2">
            Mostrando {Math.min(10, bids.length)} de {totalResults} resultados
          </p>
        </div>
      ) : (
        // No results found
        <Card className="w-full">
          <CardContent className="p-8 text-center">
            <h3 className="text-lg font-medium mb-2">
              Nenhum resultado encontrado
            </h3>
            <p className="text-gray-500">
              Tente ajustar seus filtros de busca ou usar termos mais gerais.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BidResultsList;
