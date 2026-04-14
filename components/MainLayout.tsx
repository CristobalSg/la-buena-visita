"use client";

import React, { useEffect, useState } from 'react';
import { Layout, Button, Drawer, Row, Col } from 'antd';
import { HomeOutlined, InfoCircleOutlined, MenuOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CustomFooter from './Footer';

const { Header, Content, Footer } = Layout;

type MainLayoutProps = {
  children: React.ReactNode;
};

const navItems = [
  {
    href: '/',
    label: 'INICIO',
    icon: <HomeOutlined />,
  },
  {
    href: '/quehacer',
    label: '¿QUÉ HACER?',
    icon: <InfoCircleOutlined />,
  },
  {
    href: '/info',
    label: 'ACTIVIDADES',
    icon: <InfoCircleOutlined />,
  },
];

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const selected = pathname ?? '/';
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  const handleDrawerOpen = () => setIsDrawerVisible(true);
  const handleDrawerClose = () => setIsDrawerVisible(false);

  useEffect(() => {
    setIsDrawerVisible(false);
  }, [pathname]);

  return (
    <Layout>
      <Header style={headerStyle}>
        <div className="logo" style={logoStyle}>
          <img src="https://media-public.canva.com/-1js8/MAEq6P-1js8/1/s.svg" alt="Cuidado del paciente" style={logoImageStyle} />
          <span className="header-title">LA BUENA VISITA</span>
        </div>

        <nav className="nav-buttons" style={navStyle}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                type="link"
                style={{
                  fontWeight: selected === item.href ? 'bold' : 'normal',
                  textDecoration: selected === item.href ? 'underline' : 'none',
                  color: 'black',
                  fontSize: '1.25em',
                }}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <Button
          type="text"
          icon={<MenuOutlined />}
          className="menu-button"
          onClick={handleDrawerOpen}
          aria-label="Abrir menú de navegación"
        />

        <Drawer
          title={
            <div className="drawer-title-block">
              <span className="drawer-title">LA BUENA VISITA</span>
              <span className="drawer-subtitle">Navega por el contenido principal</span>
            </div>
          }
          placement="right"
          onClose={handleDrawerClose}
          open={isDrawerVisible}
          className="mobile-nav-drawer"
        >
          <Row>
            <Col xs={24}>
              <div className="drawer-nav-list">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`drawer-nav-link${selected === item.href ? ' active' : ''}`}
                    onClick={handleDrawerClose}
                  >
                    <span className="drawer-nav-icon">{item.icon}</span>
                    <span className="drawer-nav-label">{item.label}</span>
                  </Link>
                ))}
              </div>
            </Col>
          </Row>
        </Drawer>
      </Header>

      <Content style={contentStyle}>
        {selected === '/' && (
          <img
            className="img-caplc"
            width="100%"
            height="100%"
            style={{
              maxHeight: "100%",
              objectFit: "cover",
            }}
            src="https://arc-anglerfish-arc2-prod-copesa.s3.amazonaws.com/public/W7NHXNFA2RCNXHZ7MRS2ZTSICE.jpg"
          />
        )}
        <div className="cont-style" style={contentContainerStyle}>
          {children}
        </div>
      </Content>

      <CustomFooter />
    </Layout>
  );
};

// Estilos en variables para mayor claridad
const headerStyle = {
  fontFamily: 'Montserrat, sans-serif',
  background: '#fff',
  padding: '0 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};

const logoStyle = {
  fontSize: '1.5em',
  fontWeight: 'bold',
  color: '#006D5B',
  display: 'flex',
  alignItems: 'center',
};

const logoImageStyle = {
  height: "30px",
  marginRight: '10px',
};

const navStyle = {
  gap: '10px',
};

const contentStyle = {
  minHeight: '100vh',
  background: '#F0F8FF',
  fontSize: '1.25em',
};

const contentContainerStyle = {
  marginBlock: 20,
  background: 'white',
  minHeight: 280,
  padding: 24,
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
};

export default MainLayout;
