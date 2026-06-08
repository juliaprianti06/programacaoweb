import { AppShell, Burger, Group, NavLink } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {IconWorld, IconMap, IconFlag, IconMapPin, } from "@tabler/icons-react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import "../styles/sideBar.css";

function Sidebar() {
  const [opened, { toggle }] = useDisclosure(true);
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = [
    {
      label: "Mapa",
      path: "/dashboard",
      icon: <IconWorld size={18} />,
    },
    {
      label: "Continentes",
      path: "/continentes",
      icon: <IconMap size={18} />,
    },
    {
      label: "Países",
      path: "/paises",
      icon: <IconFlag size={18} />,
    },
    {
      label: "Cidades",
      path: "/cidades",
      icon: <IconMapPin size={18} />,
    },
  ];
  
  function handleSair() {
  localStorage.removeItem("token");
  navigate("/");
  window.location.reload();
}

  return (
    <AppShell
      header={{ height: 70 }}
      navbar={{
        width: 260,
        breakpoint: "md",
        collapsed: { mobile: !opened, desktop: !opened },
      }}
      padding="md"
      className="layout"
    >
      <AppShell.Header className="header">
        <Group justify="space-between" h="100%" px="md">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              size="sm"
              color="#c7d8e7"
            />
            <span className="navbar-logo">EARTHDATA</span>
          </Group>
          <button className="navbar-login" onClick={handleSair}>Sair</button>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md" className="sidebar">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            label={item.label}
            leftSection={item.icon}
            active={location.pathname === item.path}
            onClick={() => navigate(item.path)}
            className="nav-item"
          />
        ))}
      </AppShell.Navbar>
      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

export default Sidebar;