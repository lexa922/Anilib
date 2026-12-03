export const selectRatingsById = (state) => state.ratingsById;
export const selectUserRating = (id) => (state) => (id ? (state.ratingsById[String(id)] || 0) : 0);
