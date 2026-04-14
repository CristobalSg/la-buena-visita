import React, { useEffect, useState } from 'react';
import { Layout, Row, Col } from 'antd';

const { Footer } = Layout;

const footerSections = [
  {
    title: 'Creado por',
    lines: [
      'Krishna Pavez T.',
      'Pia Maldonado B.',
      'Natalia Fuentealba S.',
      'Internas de Terapia Ocupacional',
    ],
  },
  {
    title: 'Revisado por',
    lines: ['Servicio de Medicina Fisica y Rehabilitacion'],
  },
  {
    title: 'Desarrollado por',
    lines: [
      'Cristobal Sandoval G.',
      'Estudiante de Ingenieria Civil en Informatica',
    ],
  },
];

const CustomFooter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Footer
      className="site-footer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
      }}
    >
      <div className="site-footer-shell">
        <Row gutter={[16, 16]} align="top">
          <Col xs={24} md={9} lg={8}>
            <div className="site-footer-brand">
              <p className="site-footer-brand-line">Complejo Asistencial Padre Las Casas</p>
              <p className="site-footer-brand-line">(CAPLC) {new Date().getFullYear()}</p>
            </div>
          </Col>

          <Col xs={24} md={15} lg={16}>
            <div className="site-footer-grid">
              {footerSections.map((section) => (
                <section key={section.title} className="site-footer-panel">
                  <h4 className="site-footer-panel-title">{section.title}:</h4>
                  {section.lines.map((line) => (
                    <p key={line} className="site-footer-panel-line">
                      {line}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </Col>
        </Row>
      </div>
    </Footer>
  );
};

export default CustomFooter;
