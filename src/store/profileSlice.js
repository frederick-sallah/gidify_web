import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    profileInfo: null,
};

export const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setProfileInfo: (state, action) => {
            state.profileInfo = action.payload;
        },
    },
});

export const { setProfileInfo } = profileSlice.actions;

export default profileSlice.reducer;