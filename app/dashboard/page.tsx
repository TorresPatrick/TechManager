import { Card } from "@/src/components/cardPrimary/card";
import {
  ArrowUp,
  ClipboardList,
  DollarSign,
  House,
  Monitor,
  Users,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto px-">
      <div className="flex items-center gap-2 my-6">
        <House className="size-14" />
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-md font-light">
            Visão geral da sua assistência técnica
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 sm:px-5 xl:grid-cols-4 gap-4">
        <Card
          icon={Users}
          number={245}
          percentage="12"
          title="Total de Clientes"
        />

        <Card icon={Monitor} number={320} percentage="8" title="Equipamentos" />

        <Card
          icon={ClipboardList}
          number={189}
          percentage="15"
          title="Ordens de Serviço"
        />

        <Card
          icon={DollarSign}
          number="32.750,00"
          percentage="20"
          title="Receita do mês"
        />
      </div>
    </div>
  );
}
