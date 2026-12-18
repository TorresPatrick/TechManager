import { ArrowUp, LucideIcon } from "lucide-react";

type CardProps = {
  title: string;
  icon: LucideIcon;
  number: number | string;
  percentage: string;
};

export function Card({ title, percentage, number, icon: Icon }: CardProps) {
  return (
    <>
      <div className="bg-card rounded-2xl flex items-center gap-4 px-4 py-3 border">
        <Icon className="text-secondary size-12 bg-primary rounded-full p-2" />
        <div>
          <p className="font-bold">{title}</p>
          <h1 className="font-extrabold text-3xl my-1">{number}</h1>
          <p className="flex text-[12px]">
            <ArrowUp className="text-emerald-500 size-4" />
            <p className="text-emerald-500 mr-2">{percentage}%</p>
            em relação ao mês anterior
          </p>
        </div>
      </div>
    </>
  );
}
