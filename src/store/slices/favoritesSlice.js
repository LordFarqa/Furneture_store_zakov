
import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    ids: JSON.parse(localStorage.getItem('favorites')) || [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const id = action.payload;
      const index = state.ids.indexOf(id);
      
      if (index === -1) {
        state.ids.push(id);
      } else {
        state.ids.splice(index, 1);
      }
      localStorage.setItem('favorites', JSON.stringify(state.ids));
    },
    
    addToFavorites: (state, action) => {
      const id = action.payload;
      if (!state.ids.includes(id)) {
        state.ids.push(id);
        localStorage.setItem('favorites', JSON.stringify(state.ids));
      }
    },
    
    removeFromFavorites: (state, action) => {
      const id = action.payload;
      state.ids = state.ids.filter(favId => favId !== id);
      localStorage.setItem('favorites', JSON.stringify(state.ids));
    },
    
    clearFavorites: (state) => {
      state.ids = [];
      localStorage.removeItem('favorites');
    }
  }
});

export const {
  toggleFavorite,
  addToFavorites,
  removeFromFavorites,
  clearFavorites
} = favoritesSlice.actions;

export const selectFavoritesIds = (state) => state.favorites.ids;
export const selectIsFavorite = (id) => (state) => state.favorites.ids.includes(id);

export default favoritesSlice.reducer;