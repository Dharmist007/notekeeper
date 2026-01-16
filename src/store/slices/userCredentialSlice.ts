import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserDataType } from "@/types";
// import { errorToast } from "@/utils";
// import { getAndUpdateUserThunk } from "../thunks/userCredentialsThunks";

type AddUserCredentialActionType = {
  user: UserDataType | null;
};

const initialState: AddUserCredentialActionType = {
  user: null,
};

const userCredentialSlice = createSlice({
  name: "userCredential",
  initialState,
  reducers: {
    addUserCredential: (
      state,
      action: PayloadAction<AddUserCredentialActionType>
    ) => {
      const { user } = action.payload;
      state.user = user;
    },

    updateUserData: (state, action: PayloadAction<UserDataType | null>) => {
      return {
        ...state,
        user: action.payload,
      };
    },

    clearUserCredential: (state) => {
      return {
        ...state,
        user: null,
      };
    },
  },

  // extraReducers: (builder) => {
  //   builder
  //     .addCase(getAndUpdateUserThunk.fulfilled, (state, action) => {
  //       return {
  //         ...state,
  //         user: action.payload,
  //       };
  //     })

  //     .addCase(getAndUpdateUserThunk.rejected, (_, action) => {
  //       errorToast(action.payload);
  //     });
  // },
});

// actions export
export const { addUserCredential, updateUserData, clearUserCredential } =
  userCredentialSlice.actions;

// reducer exports
export const userCredentialReducer = userCredentialSlice.reducer;
