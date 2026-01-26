@props(['image', 'city', 'price', 'duration', 'description', 'link'])

<div class="card">
    <img src="{{ $image }}" alt="{{ $city }}" class="card-image">
    <div class="card-body">
        <div class="card-header">
            <h3 class="card-title">{{ $city }}</h3>
            <span class="card-price">{{ $price }}€</span>
        </div>
        <div class="card-duration">Duración: {{ $duration }} días</div>
        <p class="card-description">{{ $description }}</p>
        <a href="{{ $link }}" class="card-btn" target="_blank">Más información</a>
    </div>
</div>
