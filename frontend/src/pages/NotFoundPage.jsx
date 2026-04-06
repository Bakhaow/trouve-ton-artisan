import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Page non trouvée - Trouve ton artisan</title>
        <meta name="description" content="La page que vous recherchez n'existe pas. Retour à l'accueil de Trouve ton artisan." />
      </Helmet>

      <Container maxWidth="md" className="not-found-page">
        <Box className="not-found-content">
          <Typography variant="h1" component="h1" className="not-found-title">
            404
          </Typography>
          <Typography variant="h4" component="h2" className="not-found-subtitle">
            Page non trouvée
          </Typography>
          <Typography paragraph className="not-found-message">
            La page que vous avez demandée n'existe pas ou a été déplacée.
          </Typography>
          <Button
            component={Link}
            to="/"
            variant="contained"
            color="primary"
            size="large"
            className="home-button"
          >
            Retour à l'accueil
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default NotFoundPage;