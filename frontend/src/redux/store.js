import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers';

const store = configureStore({
    reducer: {
        user: userReducer,
        theater: theaterReducer,
        movie: movieReducer,
        show: showReducer,
        booking: bookingReducer
    },
});
export default store;