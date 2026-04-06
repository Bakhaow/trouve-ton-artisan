const { ContactRequest, Artisan } = require('../models');
const nodemailer = require('nodemailer');

exports.sendContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message, artisan_id } = req.body;
    
    // Vérifier que l'artisan existe
    const artisan = await Artisan.findByPk(artisan_id);
    if (!artisan) {
      return res.status(404).json({
        success: false,
        message: 'Artisan non trouvé'
      });
    }
    
    // Créer la demande de contact dans la base de données
    const contactRequest = await ContactRequest.create({
      name,
      email,
      subject,
      message,
      artisan_id,
      status: 'pending'
    });
    
    // Configurer le transporteur email
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
    
    // Préparer l'email pour l'artisan
    const artisanMailOptions = {
      from: process.env.EMAIL_FROM || '"Trouve ton artisan" <noreply@trouve-ton-artisan.fr>',
      to: artisan.email,
      subject: `Nouveau message de ${name} via Trouve ton artisan: ${subject}`,
      text: `Vous avez reçu un nouveau message via la plateforme Trouve ton artisan:

De: ${name} <${email}>
Sujet: ${subject}

Message:
${message}

---
Ce message a été envoyé via la plateforme Trouve ton artisan (https://trouve-ton-artisan.fr)`,
      html: `<p>Vous avez reçu un nouveau message via la plateforme <strong>Trouve ton artisan</strong>:</p>
<p><strong>De:</strong> ${name} &lt;${email}&gt;<br>
<strong>Sujet:</strong> ${subject}</p>
<p><strong>Message:</strong></p>
<p>${message.replace(/\n/g, '<br>')}</p>
<p>---<br>
Ce message a été envoyé via la plateforme <a href="https://trouve-ton-artisan.fr">Trouve ton artisan</a></p>`
    };
    
    // Préparer l'email de confirmation pour l'utilisateur
    const userMailOptions = {
      from: process.env.EMAIL_FROM || '"Trouve ton artisan" <noreply@trouve-ton-artisan.fr>',
      to: email,
      subject: `Confirmation de votre message à ${artisan.name}`,
      text: `Cher/Chère ${name},

Nous avons bien reçu votre message destiné à ${artisan.name} et nous l'avons transmis.

Votre message:
Sujet: ${subject}
${message}

L'artisan vous répondra directement par email sous 48h.

Merci d'avoir utilisé Trouve ton artisan!

---
Trouve ton artisan - Plateforme de mise en relation avec les artisans d'Auvergne-Rhône-Alpes
https://trouve-ton-artisan.fr`,
      html: `<p>Cher/Chère ${name},</p>
<p>Nous avons bien reçu votre message destiné à <strong>${artisan.name}</strong> et nous l'avons transmis.</p>
<p><strong>Votre message:</strong><br>
<strong>Sujet:</strong> ${subject}<br>
${message.replace(/\n/g, '<br>')}</p>
<p>L'artisan vous répondra directement par email sous 48h.</p>
<p>Merci d'avoir utilisé <strong>Trouve ton artisan</strong>!</p>
<p>---<br>
<a href="https://trouve-ton-artisan.fr">Trouve ton artisan</a> - Plateforme de mise en relation avec les artisans d'Auvergne-Rhône-Alpes</p>`
    };
    
    // Envoyer les emails
    try {
      await transporter.sendMail(artisanMailOptions);
      await transporter.sendMail(userMailOptions);
      
      // Mettre à jour le statut de la demande
      await contactRequest.update({ status: 'sent' });
      
      res.json({
        success: true,
        message: 'Votre message a été envoyé avec succès à l\'artisan'
      });
    } catch (emailError) {
      console.error('Erreur lors de l\'envoi des emails:', emailError);
      
      // Mettre à jour le statut en cas d'erreur
      await contactRequest.update({ status: 'error' });
      
      res.status(500).json({
        success: false,
        message: 'Votre message a été enregistré mais une erreur est survenue lors de l\'envoi des emails'
      });
    }
    
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de l\'envoi du message'
    });
  }
};