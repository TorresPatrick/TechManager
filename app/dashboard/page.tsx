import { ArrowUp, House, Users } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="px-7 ">
      <div className="flex items-center gap-2 my-6">
        <House className="size-14" />
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-md font-light">
            Visão geral da sua assistência técnica
          </p>
        </div>
      </div>

      <div className="flex justify-between">
        <div className="bg-card rounded-2xl flex items-center gap-4 px-4 py-3 border">
          <Users className="text-secondary size-12 bg-primary rounded-full p-2" />
          <div>
            <p className="font-bold">Total de Clientes</p>
            <h1 className="font-extrabold text-3xl my-1">245</h1>
            <p className="flex text-[12px]">
              <ArrowUp className="text-emerald-500 size-4" />
              <p className="text-emerald-500">12%</p>
              em relação ao mês anterior
            </p>
          </div>
        </div>

        <div className="bg-card">
          <Users />
          <div>
            <p>Total de Clientes</p>
            <h1>245</h1>
            <p>
              <span className="text-emerald-500">
                <ArrowUp />
                12%
              </span>
            </p>
          </div>
        </div>

        <div className="bg-card">
          <Users />
          <div>
            <p>Total de Clientes</p>
            <h1>245</h1>
            <p>
              <span className="text-emerald-500">
                <ArrowUp />
                12%
              </span>
            </p>
          </div>
        </div>

        <div className="bg-card">
          <Users />
          <div>
            <p>Total de Clientes</p>
            <h1>245</h1>
            <p>
              <span className="text-emerald-500">
                <ArrowUp />
                12%
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
