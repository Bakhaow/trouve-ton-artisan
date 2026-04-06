import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Grid, CircularProgress, Alert } from '@mui/material';
import axios from 'axios';
import ArtisanCard from '../components/ArtisanCard';
import { Helmet } from 'react-helmet';

const CategoryPage = () => {
  const { category } = useParams();
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArtisansByCategory = async () => {
      try {
        // Récupérer l'ID de la catégorie depuis le nom
        const categoriesResponse = await axios.get('http://localhost:5000/api/categories');
        const categoryData = categoriesResponse.data.data.find(c => c.name.toLowerCase() === category.toLowerCase());
        
        if (categoryData) {
          // Récupérer les artisans de cette catégorie
          const artisansResponse = await axios.get('http://localhost:5000/api/artisans', {
            params: { category: categoryData.id }
          });
          
          if (artisansResponse.data.success) {
            setArtisans(artisansResponse.data.data);
          } else {
            setError('Aucun artisan disponible');
          }
        } else {
          // Si la catégorie n'est pas trouvée, charger tous les artisans
          const allArtisansResponse = await axios.get('http://localhost:5000/api/artisans');
          if (allArtisansResponse.data.success) {
            setArtisans(allArtisansResponse.data.data);
          } else {
            setError('Aucun artisan disponible');
          }
        }
      } catch (err) {
        console.error('Erreur lors du chargement:', err);
        // Charger tous les artisans en fallback
        try {
          const allArtisansResponse = await axios.get('http://localhost:5000/api/artisans');
          if (allArtisansResponse.data.success) {
            setArtisans(allArtisansResponse.data.data);
          }
        } catch (fallbackError) {
          setError('Impossible de charger les artisans');
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchArtisansByCategory();
  }, [category]);

  return (
    <>
      <Helmet>
        <title>Trouve ton artisan - {category.charAt(0).toUpperCase() + category.slice(1)}</title>
        <meta name="description" content={`Trouvez des artisans en ${category} en Auvergne-Rhône-Alpes. Professionnels qualifiés à votre service.`} />
      </Helmet>

      <Container maxWidth="lg" className="category-page">
        <Typography variant="h2" component="h1" className="page-title">
          Artisans en {category.charAt(0).toUpperCase() + category.slice(1)}
        </Typography>

        {loading ? (
          <div className="loading-container">
            <CircularProgress />
            <Typography>Chargement des artisans...</Typography>
          </div>
        ) : error ? (
          <Alert severity="error" className="error-alert">{error}</Alert>
        ) : artisans.length === 0 ? (
          <Alert severity="info">Aucun artisan trouvé dans cette catégorie.</Alert>
        ) : (
          <Grid container spacing={4} className="artisans-grid">
            {artisans.map((artisan) => (
              <Grid item xs={12} sm={6} md={4} key={artisan.id}>
                <ArtisanCard artisan={artisan} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
};

export default CategoryPage;