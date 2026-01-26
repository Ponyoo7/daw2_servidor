@extends('layouts.main')

@section('title', 'Servicios - ViajesCarla')

@section('content')
<div class="services-container">
    <h1 style="text-align: center; margin-bottom: 1rem;">Nuestros Destinos</h1>
    <p style="text-align: center; color: var(--secondary); max-width: 600px; margin: 0 auto 3rem;">Explora nuestras ofertas exclusivas para los destinos más increíbles del mundo.</p>
    
    <div class="services-grid">
        <x-card 
            image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
            city="París"
            price="450"
            duration="4"
            description="La ciudad del amor te espera con su Torre Eiffel, museos de clase mundial y gastronomía exquisita."
            link="https://www.parisinfo.com/"
        />

        <x-card 
            image="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800"
            city="Tokio"
            price="1200"
            duration="7"
            description="Una mezcla fascinante de tradición milenaria y tecnología de vanguardia en el corazón de Japón."
            link="https://www.gotokyo.org/es/index.html"
        />

        <x-card 
            image="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
            city="Nueva York"
            price="850"
            duration="5"
            description="Vive la energía de la Gran Manzana, desde Times Square hasta el pulmón de Central Park."
            link="https://www.nycgo.com/es"
        />

        <x-card 
            image="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800"
            city="Roma"
            price="380"
            duration="3"
            description="Descubre la historia en cada esquina de la Ciudad Eterna, desde el Coliseo hasta el Vaticano."
            link="https://www.turismoroma.it/es"
        />
    </div>
</div>
@endsection
