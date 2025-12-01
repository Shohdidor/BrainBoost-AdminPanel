import { createSlice } from "@reduxjs/toolkit";
import { getTopicData, getTopicDataById, postTopicById } from "../api/api";

const initialState = {
  topicData: [],
  topicById : [],
  loading: false,
};

export const TopicSlice = createSlice({
  name: "topics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTopicData.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTopicData.fulfilled, (state, action) => {
        state.loading = false;
        state.topicData = action.payload;
      })
      .addCase(getTopicData.rejected, (state) => {
        state.loading = false;
      })  
      .addCase(getTopicDataById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTopicDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.topicById = action.payload;
      })
      .addCase(getTopicDataById.rejected, (state) => {
        state.loading = false;
      })
      . addCase ( postTopicById . fulfilled , ( state , action ) => {
      state . loading = false ,
      state . topicData . push ( action . payload )
      })
  },
});

export const TopicReducer = TopicSlice.reducer;
