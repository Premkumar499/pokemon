async function fechdata() {
    try {
        const inputElement = document.getElementById('pokemon-Input');
        if (!inputElement) {
            throw new Error("Input element not found");
        }

        const pokemoninput = inputElement.value.toLowerCase().trim();

        // Log Ditto's data in console
        const no = await fetch(`https://pokeapi.co/api/v2/pokemon/ditto`);
        const nodata = await no.json();
        console.log("Ditto data:", nodata); // ✅ You will see this in console

        // Fetch user input Pokémon
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemoninput}`);
        if (!response.ok) {
            throw new Error('Pokémon not found. Please check the name.');
        }

        const data = await response.json();
        const spriteUrl = data.sprites.front_default;

        const pokemonImage = document.getElementById('pokemonsprite');
        if (!pokemonImage) {
            throw new Error("Image element not found");
        }

        pokemonImage.src = spriteUrl;
        pokemonImage.style.display = 'block';
    } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
        alert(error.message);
    }
}
