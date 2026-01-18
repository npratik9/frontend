import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IUserProfile } from "../context/auth.context";
import { getRequest } from "../config/axios.config";


interface IInitialStates {
  allUsers: null | Array<IUserProfile>,
  activeUser: null | IUserProfile
}

const initailState: IInitialStates= {
  allUsers: null,
  activeUser: null
}


export const getAllUsers = createAsyncThunk(
  "User/getAllUsers",
  async({page= 1, limit= 100}: {page?: number,limit?: number}) => {
    const response = await getRequest("/user", {params: {page: page, limit: limit}});
    return response;
  }
)   // async reducers



const userSlice = createSlice({
  name: "User",
  initialState: initailState,
  reducers: {
    setActiveUser: (state, action) => {
      state.activeUser = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getAllUsers.fulfilled, (state, action) => {
      state.allUsers = action.payload.data
    })
    builder.addCase(getAllUsers.rejected, (state) => {
      state.allUsers = null
    })
  }
});

export const {setActiveUser} = userSlice.actions
export default userSlice.reducer