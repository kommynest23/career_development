import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
}

const initialState: AuthState = {
  token: localStorage.getItem('authToken') || sessionStorage.getItem('authToken'), // Проверяем оба хранилища
  isAuthenticated: !!(localStorage.getItem('authToken') || sessionStorage.getItem('authToken')),
  rememberMe: true, 
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ token: string; rememberMe: boolean }>) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.rememberMe = action.payload.rememberMe;

      if (action.payload.rememberMe) {
        localStorage.setItem('authToken', action.payload.token);
        sessionStorage.removeItem('authToken'); 
      } else {
        sessionStorage.setItem('authToken', action.payload.token);
        localStorage.removeItem('authToken'); 
      }
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;