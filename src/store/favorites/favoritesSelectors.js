export const selectFavoritesById = (state) => state.favoritesById;
export const selectFavoritesCount = (state) => Object.keys(state.favoritesById).length;
export const selectIsFavorite = (id) => (state) => Boolean(id && state.favoritesById[String(id)]);
