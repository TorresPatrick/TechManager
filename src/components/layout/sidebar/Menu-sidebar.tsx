import {
  Box,
  DollarSign,
  House,
  List,
  Monitor,
  Users,
  Wrench,
} from "lucide-react";

export const MenuSidebar = [
  { title: "Dashboard", icon: <House />, route: "/dashboard" },
  { title: "Clientes", icon: <Users />, route: "/clientes" },
  { title: "Equipamentos", icon: <Monitor />, route: "/equipamentos" },
  { title: "OS", icon: <Wrench />, route: "/ordem-de-serviço" },
  { title: "Serviços", icon: <List />, route: "/servicos" },
  { title: "Estoque", icon: <Box />, route: "/estoque" },
  { title: "Financeiro", icon: <DollarSign />, route: "/financeiro" },
  { title: "Relatórioso", icon: <House />, route: "/relatorios" },
];
