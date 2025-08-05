const input_message = document.getElementById("inputMessage");

document.getElementById("inputMessage").addEventListener("click", function () {
  getPokemon();
});
const getPokemon = async () => {
  const pokemonName = document
    .getElementById("searchName")
    .value.trim()
    .toLowerCase();
  const displayPokemon = document.getElementById("pokemonImg");
  input_message.innerHTML = "";

  if (!pokemonName) {
    input_message.innerHTML = `<span style="color: black; padding-left: 20px;">Input must not be empty</span>`;
    displayPokemon.style.display = "none";
    return;
  }
  try {
    const pokemonData = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );
    if (!pokemonData.ok) {
      throw new Error("Could not find Pokémon");
    }
    const data = await pokemonData.json();
    const pokemonImage = data.sprites.front_default;

    if (!pokemonImage) {
      input_message.innerHTML = `<span style="color: black;">No image available for this Pokémon.</span>`;
      displayPokemon.style.display = "none";
      return;
    }

    displayPokemon.src = pokemonImage;
    displayPokemon.style.display = "block";
  } catch (error) {
    input_message.innerHTML = `<span style="color: black;">${error.message}</span>`;
    displayPokemon.style.display = "none";
  }
};
