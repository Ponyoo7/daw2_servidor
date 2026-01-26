@extends('layouts.main')

@section('title', 'Contacto - ViajesCarla')

@section('content')
<div class="contact-container">
    <h1 style="text-align: center; margin-bottom: 2rem;">Contáctanos</h1>
    
    <div class="map-container">
        <!-- Imagen estática de un mapa -->
        <img src="https://maplink.global/wp-content/uploads/2019/05/pontos-no-mapa-1024x862.jpg" alt="Mapa de ubicación" class="map-image">
    </div>

    <div class="contact-info">
        <div class="contact-item">
            <h3>📞 Teléfono</h3>
            <p><a href="tel:+34900123456">+34 900 123 456</a></p>
        </div>
        <div class="contact-item">
            <h3>✉️ Email</h3>
            <p><a href="mailto:info@viajescarla.com">info@viajescarla.com</a></p>
        </div>
        <div class="contact-item">
            <h3>📍 Dirección</h3>
            <p>Calle Principal 123, 28001 Madrid, España</p>
        </div>
    </div>
</div>
@endsection
