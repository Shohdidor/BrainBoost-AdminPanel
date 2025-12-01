import React, { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LogoutIcon from "@mui/icons-material/Logout";

export default function Layout() {
  const drawerWidth = 240;

   const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);


  const menuItems = [
    { name: "Dashboard", path: "/adminpanel", icon: <DashboardIcon /> },
    { name: "Sections", path: "/sections", icon: <MenuBookIcon /> },
    { name: "Log Out", path: "/", icon: <LogoutIcon /> },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#F5F5F5",
            color: "black",
            borderRight: "1px solid #1f2937",
          },
        }}
      >
        <Box sx={{ p: 3, fontSize: 22, fontWeight: 700, textAlign: "center" }}>
          Admin Panel
        </Box>

        <List>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "bg-gray-400 block" : "block"
              }
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon sx={{ color: "black" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.name}
                  />
                </ListItemButton>
              </ListItem>
            </NavLink>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          backgroundColor: "#f3f4f6",
          p: 4,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
