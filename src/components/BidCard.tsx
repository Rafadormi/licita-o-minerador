import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface BidCardProps {
  title: string;
  sector: string;
  region: string;
  summary: string;
  value: string;
  deadline: string;
  sourceUrl: string;
}

const BidCard = ({
  title = "Aquisição de equipamentos de informática para secretaria municipal",
  sector = "Tecnologia",
  region = "São Paulo, SP",
  summary = "Licitação para aquisição de computadores, impressoras e periféricos para modernização do parque tecnológico da Secretaria Municipal de Administração.",
  value = "R$ 250.000,00",
  deadline = "15/12/2023",
  sourceUrl = "https://example.com/licitacao",
}: BidCardProps) => {
  return (
    <Card className="w-full bg-white border-gray-200 hover:border-gray-300 transition-all">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold text-gray-800">
            {title}
          </CardTitle>
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200"
          >
            {sector}
          </Badge>
        </div>
        <CardDescription className="text-sm text-gray-500">
          {region}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-gray-700">{summary}</p>
      </CardContent>

      <CardFooter className="flex justify-between items-center pt-2 border-t border-gray-100">
        <div className="flex flex-col space-y-1">
          <div className="flex items-center">
            <span className="text-xs font-medium text-gray-500">
              Valor estimado:
            </span>
            <span className="ml-2 text-sm font-semibold text-emerald-600">
              {value}
            </span>
          </div>
          <div className="flex items-center">
            <span className="text-xs font-medium text-gray-500">Prazo:</span>
            <span className="ml-2 text-sm font-semibold text-amber-600">
              {deadline}
            </span>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1 border-gray-300 hover:bg-gray-50"
          onClick={() => window.open(sourceUrl, "_blank")}
        >
          <span>Ver original</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BidCard;
