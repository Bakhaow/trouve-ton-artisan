import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Paper, Stepper, Step, StepLabel } from '@mui/material';
import axios from 'axios';
import ArtisanCard from '../components/ArtisanCard';
import { Helmet } from 'react-helmet';

const HomePage = () => {
  const [topArtisans, setTopArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopArtisans = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/artisans/top');
        if (response.data.success && response.data.data.length > 0) {
          setTopArtisans(response.data.data);
        } else {
          // Charger des artisans par défaut si aucun résultat
          setTopArtisans([
            {
              id: 1,
              name: 'Dupont Construction',
              rating: 4.5,
              city: 'Lyon',
              about: 'Entreprise de maçonnerie familiale depuis 1985',
              email: 'contact@dupont-construction.fr',
              website: 'https://www.dupont-construction.fr',
              speciality: { name: 'Maçonnerie', category: { name: 'Bâtiment' } },
              is_top: true
            },
            {
              id: 2,
              name: 'Martin Plomberie',
              rating: 4.8,
              city: 'Grenoble',
              about: 'Plombier certifié avec 15 ans d\'expérience',
              email: 'contact@martin-plomberie.com',
              website: 'https://www.martin-plomberie.com',
              speciality: { name: 'Plomberie', category: { name: 'Bâtiment' } },
              is_top: true
            },
            {
              id: 3,
              name: 'Élec Pro',
              rating: 4.7,
              city: 'Saint-Étienne',
              about: 'Électricien professionnel pour particuliers et entreprises',
              email: 'contact@elecpro.fr',
              website: 'https://www.elecpro.fr',
              speciality: { name: 'Électricité', category: { name: 'Bâtiment' } },
              is_top: true
            }
          ]);
        }
      } catch (err) {
        console.error('Erreur lors du chargement des artisans:', err);
        // Charger des artisans par défaut en cas d'erreur
        setTopArtisans([
          {
            id: 1,
            name: 'Dupont Construction',
            rating: 4.5,
            city: 'Lyon',
            about: 'Entreprise de maçonnerie familiale depuis 1985',
            email: 'contact@dupont-construction.fr',
            website: 'https://www.dupont-construction.fr',
            speciality: { name: 'Maçonnerie', category: { name: 'Bâtiment' } },
            is_top: true
          },
          {
            id: 2,
            name: 'Martin Plomberie',
            rating: 4.8,
            city: 'Grenoble',
            about: 'Plombier certifié avec 15 ans d\'expérience',
            email: 'contact@martin-plomberie.com',
            website: 'https://www.martin-plomberie.com',
            speciality: { name: 'Plomberie', category: { name: 'Bâtiment' } },
            is_top: true
          },
          {
            id: 3,
            name: 'Élec Pro',
            rating: 4.7,
            city: 'Saint-Étienne',
            about: 'Électricien professionnel pour particuliers et entreprises',
            email: 'contact@elecpro.fr',
            website: 'https://www.elecpro.fr',
            speciality: { name: 'Électricité', category: { name: 'Bâtiment' } },
            is_top: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTopArtisans();
  }, []);

  const steps = [
    'Choisir la catégorie d\'artisanat dans le menu',
    'Choisir un artisan',
    'Le contacter via le formulaire de contact',
    'Une réponse sera apportée sous 48h'
  ];

  return (
    <>
      <Helmet>
        <title>Trouve ton artisan - Accueil</title>
        <meta name="description" content="Plateforme de mise en relation avec les artisans d'Auvergne-Rhône-Alpes. Trouvez facilement un artisan qualifié près de chez vous." />
      </Helmet>

      <Container maxWidth="lg" className="home-page">
        {/* Section Hero */}
        <Box className="hero-section">
          <Typography variant="h1" component="h1" className="hero-title">
            Trouvez l'artisan qu'il vous faut en Auvergne-Rhône-Alpes
          </Typography>
          <Typography variant="h5" className="hero-subtitle">
            Plus de 1000 artisans qualifiés à votre service
          </Typography>
        </Box>

        {/* Section Comment trouver son artisan */}
        <Paper elevation={3} className="how-to-section">
          <Typography variant="h2" component="h2" className="section-title">
            Comment trouver mon artisan ?
          </Typography>
          
          <Stepper activeStep={-1} orientation="vertical" className="how-to-stepper">
            {steps.map((step, index) => (
              <Step key={index}>
                <StepLabel>
                  <Typography variant="h6">Étape {index + 1}</Typography>
                  <Typography>{step}</Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Section Artisans du mois */}
        <Box className="top-artisans-section">
          <Typography variant="h2" component="h2" className="section-title">
            Nos artisans du mois
          </Typography>

          {loading ? (
            <Typography>Chargement des artisans...</Typography>
          ) : error ? (
            <Typography color="error">{error}</Typography>
          ) : (
            <Grid container spacing={4} className="artisans-grid">
              {topArtisans.map((artisan) => (
                <Grid item xs={12} sm={6} md={4} key={artisan.id}>
                  <ArtisanCard artisan={artisan} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Section À propos */}
        <Paper elevation={3} className="about-section">
          <Typography variant="h2" component="h2" className="section-title">
            À propos de Trouve ton artisan
          </Typography>
          <Typography paragraph>
            Trouve ton artisan est une plateforme dédiée à la mise en relation entre particuliers et artisans qualifiés 
            de la région Auvergne-Rhône-Alpes. Notre mission est de faciliter l'accès aux professionnels du bâtiment, 
            des services, de la fabrication et de l'alimentation locale.
          </Typography>
          <Typography paragraph>
            Tous nos artisans sont soigneusement sélectionnés pour leur expertise et leur professionnalisme. 
            Nous mettons un point d'honneur à promouvoir l'artisanat local et les savoir-faire régionaux.
          </Typography>
        </Paper>
      </Container>
    </>
  );
};

export default HomePage;