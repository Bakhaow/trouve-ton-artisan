import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';
import { Helmet } from 'react-helmet';

const LegalPage = ({ type }) => {
  const getPageContent = () => {
    switch (type) {
      case 'mentions':
        return {
          title: 'Mentions légales',
          content: (
            <>
              <Typography paragraph>
                <strong>Éditeur du site :</strong><br />
                Trouve ton artisan<br />
                101 cours Charlemagne<br />
                CS 20033<br />
                69269 LYON CEDEX 02<br />
                France
              </Typography>
              <Typography paragraph>
                <strong>Directeur de la publication :</strong><br />
                [Nom du responsable]
              </Typography>
              <Typography paragraph>
                <strong>Hébergement :</strong><br />
                [Nom de l'hébergeur]<br />
                [Adresse de l'hébergeur]
              </Typography>
            </>
          )
        };
      case 'donnees':
        return {
          title: 'Protection des données personnelles',
          content: (
            <>
              <Typography paragraph>
                Conformément à la loi « informatique et libertés » du 6 janvier 1978 modifiée, 
                vous bénéficiez d'un droit d'accès et de rectification aux informations qui vous 
                concernent.
              </Typography>
              <Typography paragraph>
                Pour exercer ce droit, veuillez nous contacter à l'adresse suivante : 
                contact@trouve-ton-artisan.fr
              </Typography>
            </>
          )
        };
      case 'accessibilite':
        return {
          title: 'Accessibilité',
          content: (
            <>
              <Typography paragraph>
                Trouve ton artisan s'engage à rendre son site accessible conformément à 
                l'article 47 de la loi n° 2005-102 du 11 février 2005.
              </Typography>
              <Typography paragraph>
                Ce site est en cours de mise en conformité avec le référentiel général 
                d'amélioration de l'accessibilité (RGAA).
              </Typography>
            </>
          )
        };
      case 'cookies':
        return {
          title: 'Politique de cookies',
          content: (
            <>
              <Typography paragraph>
                Ce site utilise des cookies pour améliorer votre expérience de navigation 
                et analyser le trafic.
              </Typography>
              <Typography paragraph>
                Vous pouvez désactiver les cookies dans les paramètres de votre navigateur.
              </Typography>
            </>
          )
        };
      default:
        return {
          title: 'Page légale',
          content: <Typography>Contenu légal</Typography>
        };
    }
  };

  const { title, content } = getPageContent();

  return (
    <>
      <Helmet>
        <title>{title} - Trouve ton artisan</title>
        <meta name="description" content={`Consultez les ${title.toLowerCase()} de la plateforme Trouve ton artisan.`} />
      </Helmet>

      <Container maxWidth="md" className="legal-page">
        <Paper elevation={3} className="legal-paper">
          <Typography variant="h2" component="h1" className="legal-title">
            {title}
          </Typography>
          
          <Box className="legal-content">
            {content}
          </Box>
          
          <Typography variant="body2" className="legal-construction">
            Page en construction
          </Typography>
        </Paper>
      </Container>
    </>
  );
};

export default LegalPage;