# Navegacao

Componentes de navegacao para seu site.

## Navbar Simples

```html
<nav class="bg-white shadow-md">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <a href="/" class="text-xl font-bold text-primary-600">
                Campeonato
            </a>

            <!-- Links -->
            <div class="flex gap-6">
                <a href="/" class="text-gray-600 hover:text-primary-600
                                   transition-colors">
                    Inicio
                </a>
                <a href="/times" class="text-gray-600 hover:text-primary-600
                                        transition-colors">
                    Times
                </a>
                <a href="/partidas" class="text-gray-600 hover:text-primary-600
                                           transition-colors">
                    Partidas
                </a>
            </div>
        </div>
    </div>
</nav>
```

## Navbar com Botao

```html
<nav class="bg-white shadow-md">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center h-16">
            <a href="/" class="text-xl font-bold text-primary-600">
                Campeonato
            </a>

            <div class="flex items-center gap-6">
                <a href="/" class="text-gray-600 hover:text-primary-600">Inicio</a>
                <a href="/times" class="text-gray-600 hover:text-primary-600">Times</a>
                <a href="/partidas" class="text-gray-600 hover:text-primary-600">Partidas</a>

                <a href="/admin"
                   class="bg-primary-500 hover:bg-primary-600 text-white
                          px-4 py-2 rounded-lg transition-colors">
                    Admin
                </a>
            </div>
        </div>
    </div>
</nav>
```

## Navbar Responsiva

```html
<nav class="bg-white shadow-md">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <a href="/" class="text-xl font-bold text-primary-600">
                Campeonato
            </a>

            <!-- Menu Desktop -->
            <div class="hidden md:flex items-center gap-6">
                <a href="/" class="text-gray-600 hover:text-primary-600">Inicio</a>
                <a href="/times" class="text-gray-600 hover:text-primary-600">Times</a>
                <a href="/partidas" class="text-gray-600 hover:text-primary-600">Partidas</a>
            </div>

            <!-- Botao Mobile -->
            <button id="menu-btn" class="md:hidden p-2 text-gray-600
                                         hover:text-primary-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor"
                     viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
        </div>

        <!-- Menu Mobile -->
        <div id="mobile-menu" class="hidden md:hidden pb-4">
            <a href="/" class="block py-2 text-gray-600">Inicio</a>
            <a href="/times" class="block py-2 text-gray-600">Times</a>
            <a href="/partidas" class="block py-2 text-gray-600">Partidas</a>
        </div>
    </div>
</nav>

<script>
document.getElementById('menu-btn').addEventListener('click', function() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
});
</script>
```

## Breadcrumb

```html
<nav class="text-sm text-gray-500 mb-4">
    <ol class="flex items-center gap-2">
        <li>
            <a href="/" class="hover:text-primary-600">Inicio</a>
        </li>
        <li>
            <svg class="w-4 h-4" fill="none" stroke="currentColor"
                 viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                      stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
        </li>
        <li>
            <a href="/times" class="hover:text-primary-600">Times</a>
        </li>
        <li>
            <svg class="w-4 h-4" fill="none" stroke="currentColor"
                 viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                      stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
        </li>
        <li class="text-gray-800 font-medium">Flamengo</li>
    </ol>
</nav>
```

## Footer

```html
<footer class="bg-gray-800 text-white mt-16">
    <div class="container mx-auto px-4 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="text-center md:text-left">
                <h3 class="text-lg font-bold">Sistema de Campeonato</h3>
                <p class="text-gray-400 text-sm">
                    Gerencie seu campeonato de forma simples
                </p>
            </div>

            <div class="flex gap-6 text-gray-400">
                <a href="/" class="hover:text-white transition-colors">Inicio</a>
                <a href="/times" class="hover:text-white transition-colors">Times</a>
                <a href="/partidas" class="hover:text-white transition-colors">Partidas</a>
            </div>
        </div>

        <div class="border-t border-gray-700 mt-6 pt-6 text-center text-gray-500 text-sm">
            Feito com Python + Django
        </div>
    </div>
</footer>
```

## Tabs

```html
<div class="border-b border-gray-200">
    <nav class="flex gap-4">
        <a href="#" class="py-3 px-1 border-b-2 border-primary-500
                          text-primary-600 font-medium">
            Classificacao
        </a>
        <a href="#" class="py-3 px-1 border-b-2 border-transparent
                          text-gray-500 hover:text-gray-700
                          hover:border-gray-300 transition-colors">
            Artilheiros
        </a>
        <a href="#" class="py-3 px-1 border-b-2 border-transparent
                          text-gray-500 hover:text-gray-700
                          hover:border-gray-300 transition-colors">
            Estatisticas
        </a>
    </nav>
</div>
```
