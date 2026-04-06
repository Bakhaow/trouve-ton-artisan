import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Grid, Paper, CircularProgress, Alert, Divider, Chip } from '@mui/material';
import axios from 'axios';
import RatingStars from '../components/RatingStars';
import ContactForm from '../components/ContactForm';
import { Helmet } from 'react-helmet';

const ArtisanPage = () => {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArtisan = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/artisans/${id}`);
        if (response.data.success) {
          setArtisan(response.data.data);
        } else {
          setError('Artisan non trouvé');
        }
      } catch (err) {
        setError('Impossible de charger les informations de l\'artisan');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchArtisan();
  }, [id]);

  if (loading) {
    return (
      <Container maxWidth="lg" className="loading-container">
        <CircularProgress />
        <Typography>Chargement des informations...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" className="error-alert">{error}</Alert>
      </Container>
    );
  }

  return (
    <>
      <Helmet>
        <title>Trouve ton artisan - {artisan.name}</title>
        <meta name="description" content={`Découvrez ${artisan.name}, ${artisan.speciality.name} à ${artisan.city}. ${artisan.about}`} />
      </Helmet>

      <Container maxWidth="lg" className="artisan-page">
        <Grid container spacing={4}>
          {/* Column gauche - Informations */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} className="artisan-info">
              <Typography variant="h2" component="h1" className="artisan-name">
                {artisan.name}
              </Typography>

              <Divider className="artisan-divider" />

              <Box className="artisan-details">
                <Chip
                  label={artisan.speciality.name}
                  className="artisan-speciality-chip"
                />
                <Typography variant="body1" className="artisan-category">
                  {artisan.speciality.category.name}
                </Typography>
                <Typography variant="body1" className="artisan-city">
                  {artisan.city}
                </Typography>
              </Box>

              <Divider className="artisan-divider" />

              <Box className="artisan-rating">
                <Typography variant="h6">Note des clients</Typography>
                <RatingStars value={artisan.rating} />
              </Box>

              <Divider className="artisan-divider" />

              <Box className="artisan-about">
                <Typography variant="h6">À propos</Typography>
                <Typography paragraph>
                  {artisan.about}
                </Typography>
              </Box>

              {artisan.website && (
                <>
                  <Divider className="artisan-divider" />
                  <Box className="artisan-website">
                    <Typography variant="h6">Site web</Typography>
                    <Typography>
                      <a href={artisan.website} target="_blank" rel="noopener noreferrer">
                        {artisan.website.replace(/^https?:\/\//, '')}
                      </a>
                    </Typography>
                  </Box>
                </>
              )}
            </Paper>
          </Grid>

          {/* Column droite - Formulaire de contact */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} className="contact-paper">
              <Typography variant="h4" component="h2" className="contact-title">
                Contacter {artisan.name}
              </Typography>
              <Typography paragraph className="contact-subtitle">
                Remplissez ce formulaire pour envoyer un message directement à {artisan.name}.
                Vous recevrez une réponse sous 48h.
              </Typography>
              
              <ContactForm artisanId={artisan.id} artisanName={artisan.name} />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default ArtisanPage;