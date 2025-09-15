import React, { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { Search } from "lucide-react";

interface SearchFormProps {
  onSearch?: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  industrySector: string;
  state: string;
  municipality: string;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch = () => {} }) => {
  const [industrySector, setIndustrySector] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [municipality, setMunicipality] = useState<string>("");
  const [availableMunicipalities, setAvailableMunicipalities] = useState<
    string[]
  >([]);

  // Mock data for demonstration purposes
  const industrySectors = [
    "Construction",
    "Healthcare",
    "Information Technology",
    "Education",
    "Transportation",
    "Energy",
    "Agriculture",
  ];

  const states = [
    "São Paulo",
    "Rio de Janeiro",
    "Minas Gerais",
    "Bahia",
    "Paraná",
  ];

  // Mock municipality data by state
  const municipalitiesByState: Record<string, string[]> = {
    "São Paulo": ["São Paulo", "Campinas", "Santos", "Ribeirão Preto"],
    "Rio de Janeiro": [
      "Rio de Janeiro",
      "Niterói",
      "Petrópolis",
      "Angra dos Reis",
    ],
    "Minas Gerais": [
      "Belo Horizonte",
      "Uberlândia",
      "Juiz de Fora",
      "Ouro Preto",
    ],
    Bahia: [
      "Salvador",
      "Feira de Santana",
      "Vitória da Conquista",
      "Porto Seguro",
    ],
    Paraná: ["Curitiba", "Londrina", "Maringá", "Foz do Iguaçu"],
  };

  // Update available municipalities when state changes
  useEffect(() => {
    if (state) {
      setAvailableMunicipalities(municipalitiesByState[state] || []);
      setMunicipality(""); // Reset municipality when state changes
    } else {
      setAvailableMunicipalities([]);
      setMunicipality("");
    }
  }, [state]);

  const handleSearch = () => {
    onSearch({
      industrySector,
      state,
      municipality,
    });
  };

  return (
    <Card className="w-full bg-white shadow-md">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="industry-sector">Industry Sector</Label>
            <Select value={industrySector} onValueChange={setIndustrySector}>
              <SelectTrigger id="industry-sector">
                <SelectValue placeholder="Select industry sector" />
              </SelectTrigger>
              <SelectContent>
                {industrySectors.map((sector) => (
                  <SelectItem key={sector} value={sector}>
                    {sector}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">State</Label>
            <Select value={state} onValueChange={setState}>
              <SelectTrigger id="state">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {states.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="municipality">Municipality</Label>
            <Select
              value={municipality}
              onValueChange={setMunicipality}
              disabled={!state}
            >
              <SelectTrigger id="municipality">
                <SelectValue
                  placeholder={
                    state ? "Select municipality" : "Select a state first"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {availableMunicipalities.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Search className="mr-2 h-4 w-4" />
            Search Bids
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchForm;
